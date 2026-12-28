using System.Data;
using System.Text.Json;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Logging;
using TableMesa.Api.Auth;
using TableMesa.Api.Models;

namespace TableMesa.Api.Data;

public interface ISqlProgressRepository
{
    bool IsConfigured { get; }
    Task<ProgressSnapshotDto> GetProgressAsync(string userId, CancellationToken ct);
    Task<ProgressSnapshotDto> UpsertProgressAsync(ClientPrincipal user, SaveProgressRequest request, CancellationToken ct);
    Task ResetProgressAsync(string userId, CancellationToken ct);
}

/// <summary>
/// T-SQL repository optimized for the Azure SQL Database Free Offer:
/// - Single round-trip reads (multiple result sets) and atomic OPENJSON MERGE writes.
/// - Built-in retry logic specifically tuned for Azure SQL Serverless auto-pause wakeups (error 40613).
/// - Always closes connections promptly so the 15-minute idle auto-pause works as designed.
/// </summary>
public sealed class SqlProgressRepository : ISqlProgressRepository
{
    private readonly string? _connectionString;
    private readonly ILogger<SqlProgressRepository> _logger;

    // Transient SQL error numbers including 40613 (Azure SQL Serverless waking from auto-pause)
    private static readonly SqlRetryLogicBaseProvider ServerlessRetryProvider =
        SqlConfigurableRetryFactory.CreateExponentialRetryProvider(new SqlRetryLogicOption
        {
            NumberOfTries = 5,
            DeltaTime = TimeSpan.FromSeconds(3),
            MaxTimeInterval = TimeSpan.FromSeconds(20),
            TransientErrors = [40613, 40197, 40501, 49918, 49919, 49920, 10928, 10929, -2]
        });

    private const int MaxDraftLength = 50_000;
    private const int MaxDraftEntries = 120;

    public SqlProgressRepository(ILogger<SqlProgressRepository> logger)
    {
        _logger = logger;
        _connectionString =
            Environment.GetEnvironmentVariable("SqlConnectionString")
            ?? Environment.GetEnvironmentVariable("SQLCONNSTR_SqlConnectionString");
    }

    public bool IsConfigured => !string.IsNullOrWhiteSpace(_connectionString);

    private SqlConnection CreateConnection()
    {
        if (string.IsNullOrWhiteSpace(_connectionString))
        {
            throw new InvalidOperationException(
                "SqlConnectionString app setting is not configured in Azure Static Web Apps."
            );
        }

        return new SqlConnection(_connectionString)
        {
            RetryLogicProvider = ServerlessRetryProvider
        };
    }

    public async Task<ProgressSnapshotDto> GetProgressAsync(string userId, CancellationToken ct)
    {
        await using var conn = CreateConnection();
        await conn.OpenAsync(ct);

        const string sql = """
            SELECT TotalXp, LastSeenUtc
            FROM dbo.Users
            WHERE UserId = @UserId;

            SELECT ProblemId
            FROM dbo.UserSolvedProblems
            WHERE UserId = @UserId
            ORDER BY SolvedAtUtc ASC;

            SELECT ProblemId, Language, CodeDraft
            FROM dbo.UserDrafts
            WHERE UserId = @UserId;
            """;

        await using var cmd = new SqlCommand(sql, conn);
        cmd.Parameters.Add("@UserId", SqlDbType.NVarChar, 128).Value = userId;

        return await ReadSnapshotAsync(cmd, ct);
    }

    public async Task<ProgressSnapshotDto> UpsertProgressAsync(
        ClientPrincipal user,
        SaveProgressRequest request,
        CancellationToken ct)
    {
        var solvedIds = (request.SolvedIds ?? [])
            .Where(id => !string.IsNullOrWhiteSpace(id) && id.Length <= 80)
            .Select(id => id.Trim())
            .Distinct(StringComparer.Ordinal)
            .Take(200)
            .ToArray();

        var draftRows = new List<DraftRow>();
        if (request.Drafts is not null)
        {
            foreach (var (key, code) in request.Drafts.Take(MaxDraftEntries))
            {
                var sep = key.LastIndexOf(':');
                if (sep <= 0 || sep >= key.Length - 1) continue;

                var problemId = key[..sep].Trim();
                var language = key[(sep + 1)..].Trim().ToLowerInvariant();
                if (problemId.Length is 0 or > 80) continue;
                if (language is not ("python" or "javascript" or "csharp" or "java" or "sql")) continue;

                var safeCode = code.Length > MaxDraftLength ? code[..MaxDraftLength] : code;
                draftRows.Add(new DraftRow(problemId, language, safeCode));
            }
        }

        var solvedJson = JsonSerializer.Serialize(solvedIds);
        var draftsJson = JsonSerializer.Serialize(draftRows);
        var clampedXp = Math.Clamp(request.TotalXp, 0, 1_000_000);
        var displayName = string.IsNullOrWhiteSpace(user.UserDetails)
            ? user.UserId
            : user.UserDetails.Trim()[..Math.Min(user.UserDetails.Trim().Length, 100)];
        var provider = string.IsNullOrWhiteSpace(user.IdentityProvider)
            ? "github"
            : user.IdentityProvider.Trim()[..Math.Min(user.IdentityProvider.Trim().Length, 32)];

        await using var conn = CreateConnection();
        await conn.OpenAsync(ct);
        await using var tx = (SqlTransaction)await conn.BeginTransactionAsync(ct);

        try
        {
            const string upsertSql = """
                -- 1. Upsert user profile (keep the higher XP when syncing across devices)
                MERGE dbo.Users WITH (HOLDLOCK) AS target
                USING (SELECT @UserId AS UserId) AS src
                   ON target.UserId = src.UserId
                WHEN MATCHED THEN
                    UPDATE SET
                        DisplayName = @DisplayName,
                        IdentityProvider = @Provider,
                        TotalXp = CASE WHEN @TotalXp > target.TotalXp THEN @TotalXp ELSE target.TotalXp END,
                        LastSeenUtc = SYSUTCDATETIME()
                WHEN NOT MATCHED THEN
                    INSERT (UserId, IdentityProvider, DisplayName, TotalXp, CreatedAtUtc, LastSeenUtc)
                    VALUES (@UserId, @Provider, @DisplayName, @TotalXp, SYSUTCDATETIME(), SYSUTCDATETIME());

                -- 2. Union-merge solved problems (never lose a previously solved lab)
                MERGE dbo.UserSolvedProblems WITH (HOLDLOCK) AS target
                USING (
                    SELECT DISTINCT CAST([value] AS NVARCHAR(80)) AS ProblemId
                    FROM OPENJSON(@SolvedJson)
                ) AS src
                   ON target.UserId = @UserId AND target.ProblemId = src.ProblemId
                WHEN NOT MATCHED THEN
                    INSERT (UserId, ProblemId, SolvedAtUtc)
                    VALUES (@UserId, src.ProblemId, SYSUTCDATETIME());

                -- 3. Upsert code drafts
                MERGE dbo.UserDrafts WITH (HOLDLOCK) AS target
                USING (
                    SELECT ProblemId, Language, CodeDraft
                    FROM OPENJSON(@DraftsJson)
                    WITH (
                        ProblemId NVARCHAR(80)  '$.ProblemId',
                        Language  NVARCHAR(20)  '$.Language',
                        CodeDraft NVARCHAR(MAX) '$.CodeDraft'
                    )
                ) AS src
                   ON target.UserId = @UserId
                  AND target.ProblemId = src.ProblemId
                  AND target.Language = src.Language
                WHEN MATCHED THEN
                    UPDATE SET
                        CodeDraft = src.CodeDraft,
                        UpdatedAtUtc = SYSUTCDATETIME()
                WHEN NOT MATCHED THEN
                    INSERT (UserId, ProblemId, Language, CodeDraft, UpdatedAtUtc)
                    VALUES (@UserId, src.ProblemId, src.Language, src.CodeDraft, SYSUTCDATETIME());

                -- 4. Return authoritative merged snapshot in the same round-trip
                SELECT TotalXp, LastSeenUtc
                FROM dbo.Users
                WHERE UserId = @UserId;

                SELECT ProblemId
                FROM dbo.UserSolvedProblems
                WHERE UserId = @UserId
                ORDER BY SolvedAtUtc ASC;

                SELECT ProblemId, Language, CodeDraft
                FROM dbo.UserDrafts
                WHERE UserId = @UserId;
                """;

            await using var cmd = new SqlCommand(upsertSql, conn, tx);
            cmd.Parameters.Add("@UserId", SqlDbType.NVarChar, 128).Value = user.UserId;
            cmd.Parameters.Add("@Provider", SqlDbType.NVarChar, 32).Value = provider;
            cmd.Parameters.Add("@DisplayName", SqlDbType.NVarChar, 100).Value = displayName;
            cmd.Parameters.Add("@TotalXp", SqlDbType.Int).Value = clampedXp;
            cmd.Parameters.Add("@SolvedJson", SqlDbType.NVarChar, -1).Value = solvedJson;
            cmd.Parameters.Add("@DraftsJson", SqlDbType.NVarChar, -1).Value = draftsJson;

            var snapshot = await ReadSnapshotAsync(cmd, ct);
            await tx.CommitAsync(ct);

            _logger.LogInformation(
                "Synced progress for {User} ({SolvedCount} solved, {DraftCount} drafts)",
                displayName,
                snapshot.SolvedIds.Length,
                snapshot.Drafts.Count
            );

            return snapshot;
        }
        catch
        {
            await tx.RollbackAsync(ct);
            throw;
        }
    }

    public async Task ResetProgressAsync(string userId, CancellationToken ct)
    {
        await using var conn = CreateConnection();
        await conn.OpenAsync(ct);

        const string sql = """
            DELETE FROM dbo.UserDrafts WHERE UserId = @UserId;
            DELETE FROM dbo.UserSolvedProblems WHERE UserId = @UserId;
            UPDATE dbo.Users
               SET TotalXp = 0,
                   LastSeenUtc = SYSUTCDATETIME()
             WHERE UserId = @UserId;
            """;

        await using var cmd = new SqlCommand(sql, conn);
        cmd.Parameters.Add("@UserId", SqlDbType.NVarChar, 128).Value = userId;
        await cmd.ExecuteNonQueryAsync(ct);
    }

    private static async Task<ProgressSnapshotDto> ReadSnapshotAsync(SqlCommand cmd, CancellationToken ct)
    {
        int totalXp = 0;
        DateTime lastUpdatedUtc = DateTime.UtcNow;
        var solved = new List<string>();
        var drafts = new Dictionary<string, string>(StringComparer.Ordinal);

        await using var reader = await cmd.ExecuteReaderAsync(ct);

        // Result set 1: dbo.Users
        if (await reader.ReadAsync(ct))
        {
            totalXp = reader.GetInt32(0);
            lastUpdatedUtc = DateTime.SpecifyKind(reader.GetDateTime(1), DateTimeKind.Utc);
        }

        // Result set 2: dbo.UserSolvedProblems
        if (await reader.NextResultAsync(ct))
        {
            while (await reader.ReadAsync(ct))
            {
                solved.Add(reader.GetString(0));
            }
        }

        // Result set 3: dbo.UserDrafts
        if (await reader.NextResultAsync(ct))
        {
            while (await reader.ReadAsync(ct))
            {
                var key = $"{reader.GetString(0)}:{reader.GetString(1)}";
                drafts[key] = reader.IsDBNull(2) ? string.Empty : reader.GetString(2);
            }
        }

        return new ProgressSnapshotDto(
            SolvedIds: solved.ToArray(),
            Drafts: drafts,
            TotalXp: totalXp,
            LastUpdatedIso: lastUpdatedUtc.ToString("O")
        );
    }

    private sealed record DraftRow(string ProblemId, string Language, string CodeDraft);
}
