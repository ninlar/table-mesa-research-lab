namespace TableMesa.Api.Models;

public sealed record ProgressSnapshotDto(
    string[] SolvedIds,
    Dictionary<string, string> Drafts,
    int TotalXp,
    string LastUpdatedIso
);

public sealed record SaveProgressRequest(
    string[]? SolvedIds,
    Dictionary<string, string>? Drafts,
    int TotalXp
);

public sealed record HealthResponse(
    string Status,
    string Runtime,
    bool DatabaseConfigured,
    string UtcNow
);
