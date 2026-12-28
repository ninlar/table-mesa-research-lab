using System.Net;
using System.Text.Json;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Http;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Logging;
using TableMesa.Api.Auth;
using TableMesa.Api.Data;
using TableMesa.Api.Models;

namespace TableMesa.Api.Functions;

public sealed class ProgressFunctions
{
    private readonly ISqlProgressRepository _repo;
    private readonly ILogger<ProgressFunctions> _logger;

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
    };

    public ProgressFunctions(ISqlProgressRepository repo, ILogger<ProgressFunctions> logger)
    {
        _repo = repo;
        _logger = logger;
    }

    /// <summary>
    /// Lightweight health endpoint. Intentionally does NOT open a SQL connection
    /// so uptime checks never wake Azure SQL Serverless or burn free vCore-seconds.
    /// </summary>
    [Function("Health")]
    public async Task<HttpResponseData> Health(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "health")] HttpRequestData req)
    {
        var payload = new HealthResponse(
            Status: "ok",
            Runtime: "dotnet-8-isolated",
            DatabaseConfigured: _repo.IsConfigured,
            UtcNow: DateTime.UtcNow.ToString("O")
        );
        return await WriteJsonAsync(req, HttpStatusCode.OK, payload);
    }

    [Function("GetProgress")]
    public async Task<HttpResponseData> GetProgress(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "progress")] HttpRequestData req,
        CancellationToken ct)
    {
        var user = StaticWebAppsAuth.TryGetAuthenticatedUser(req);
        if (user is null)
        {
            return await WriteJsonAsync(req, HttpStatusCode.Unauthorized, new { error = "Sign in required." });
        }

        if (!_repo.IsConfigured)
        {
            return await WriteJsonAsync(req, HttpStatusCode.ServiceUnavailable, new
            {
                error = "Azure SQL is not configured yet (missing SqlConnectionString)."
            });
        }

        try
        {
            var snapshot = await _repo.GetProgressAsync(user.UserId, ct);
            return await WriteJsonAsync(req, HttpStatusCode.OK, snapshot);
        }
        catch (SqlException ex) when (IsDatabaseWakingOrPaused(ex))
        {
            _logger.LogWarning(ex, "Azure SQL Free DB is resuming or paused (SQL error {Number}).", ex.Number);
            return await WriteJsonAsync(req, HttpStatusCode.ServiceUnavailable, new
            {
                code = "DB_WAKING",
                error = "Azure SQL Free database is waking up from auto-pause. Your progress is safely stored locally."
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to load progress for user {UserId}.", user.UserId);
            return await WriteJsonAsync(req, HttpStatusCode.InternalServerError, new
            {
                error = "Failed to load cloud progress."
            });
        }
    }

    [Function("SaveProgress")]
    public async Task<HttpResponseData> SaveProgress(
        [HttpTrigger(AuthorizationLevel.Anonymous, "post", Route = "progress")] HttpRequestData req,
        CancellationToken ct)
    {
        var user = StaticWebAppsAuth.TryGetAuthenticatedUser(req);
        if (user is null)
        {
            return await WriteJsonAsync(req, HttpStatusCode.Unauthorized, new { error = "Sign in required." });
        }

        if (!_repo.IsConfigured)
        {
            return await WriteJsonAsync(req, HttpStatusCode.ServiceUnavailable, new
            {
                error = "Azure SQL is not configured yet (missing SqlConnectionString)."
            });
        }

        SaveProgressRequest? payload;
        try
        {
            payload = await JsonSerializer.DeserializeAsync<SaveProgressRequest>(req.Body, JsonOptions, ct);
        }
        catch
        {
            return await WriteJsonAsync(req, HttpStatusCode.BadRequest, new { error = "Invalid JSON payload." });
        }

        if (payload is null)
        {
            return await WriteJsonAsync(req, HttpStatusCode.BadRequest, new { error = "Request body is required." });
        }

        try
        {
            var merged = await _repo.UpsertProgressAsync(user, payload, ct);
            return await WriteJsonAsync(req, HttpStatusCode.OK, merged);
        }
        catch (SqlException ex) when (IsDatabaseWakingOrPaused(ex))
        {
            _logger.LogWarning(ex, "Azure SQL Free DB is resuming or paused during save (SQL error {Number}).", ex.Number);
            return await WriteJsonAsync(req, HttpStatusCode.ServiceUnavailable, new
            {
                code = "DB_WAKING",
                error = "Azure SQL Free database is waking up from auto-pause. Progress is saved locally and will sync shortly."
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to save progress for user {UserId}.", user.UserId);
            return await WriteJsonAsync(req, HttpStatusCode.InternalServerError, new
            {
                error = "Failed to save cloud progress."
            });
        }
    }

    [Function("ResetProgress")]
    public async Task<HttpResponseData> ResetProgress(
        [HttpTrigger(AuthorizationLevel.Anonymous, "delete", Route = "progress")] HttpRequestData req,
        CancellationToken ct)
    {
        var user = StaticWebAppsAuth.TryGetAuthenticatedUser(req);
        if (user is null)
        {
            return await WriteJsonAsync(req, HttpStatusCode.Unauthorized, new { error = "Sign in required." });
        }

        if (!_repo.IsConfigured)
        {
            return await WriteJsonAsync(req, HttpStatusCode.ServiceUnavailable, new
            {
                error = "Azure SQL is not configured yet."
            });
        }

        try
        {
            await _repo.ResetProgressAsync(user.UserId, ct);
            return await WriteJsonAsync(req, HttpStatusCode.OK, new { reset = true });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to reset progress for user {UserId}.", user.UserId);
            return await WriteJsonAsync(req, HttpStatusCode.InternalServerError, new
            {
                error = "Failed to reset cloud progress."
            });
        }
    }

    private static bool IsDatabaseWakingOrPaused(SqlException ex) =>
        ex.Number is 40613 or 40197 or 40501 or 49918 or 49919 or 49920;

    private static async Task<HttpResponseData> WriteJsonAsync<T>(
        HttpRequestData req,
        HttpStatusCode status,
        T body)
    {
        var res = req.CreateResponse(status);
        res.Headers.Add("Content-Type", "application/json; charset=utf-8");
        await res.WriteStringAsync(JsonSerializer.Serialize(body, JsonOptions));
        return res;
    }
}
