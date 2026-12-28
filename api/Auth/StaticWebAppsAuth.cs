using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.Azure.Functions.Worker.Http;

namespace TableMesa.Api.Auth;

/// <summary>
/// Represents the verified identity injected by Azure Static Web Apps
/// in the base64-encoded <c>x-ms-client-principal</c> header.
/// </summary>
public sealed record ClientPrincipal(
    [property: JsonPropertyName("identityProvider")] string IdentityProvider,
    [property: JsonPropertyName("userId")] string UserId,
    [property: JsonPropertyName("userDetails")] string UserDetails,
    [property: JsonPropertyName("userRoles")] string[] UserRoles
);

public static class StaticWebAppsAuth
{
    private const string PrincipalHeader = "x-ms-client-principal";

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
    };

    public static ClientPrincipal? TryGetAuthenticatedUser(HttpRequestData req)
    {
        if (req.Headers.TryGetValues(PrincipalHeader, out var values))
        {
            var encoded = values.FirstOrDefault();
            if (!string.IsNullOrWhiteSpace(encoded))
            {
                try
                {
                    var bytes = Convert.FromBase64String(encoded);
                    var json = Encoding.UTF8.GetString(bytes);
                    var principal = JsonSerializer.Deserialize<ClientPrincipal>(json, JsonOptions);

                    if (principal is not null
                        && !string.IsNullOrWhiteSpace(principal.UserId)
                        && principal.UserRoles?.Contains("authenticated", StringComparer.OrdinalIgnoreCase) == true)
                    {
                        return principal;
                    }
                }
                catch
                {
                    return null;
                }
            }
        }

        // Optional local-dev fallback when testing via `func start` without SWA CLI.
        // Never set DEV_MOCK_USER in Azure production app settings.
        var mockUser = Environment.GetEnvironmentVariable("DEV_MOCK_USER");
        if (!string.IsNullOrWhiteSpace(mockUser))
        {
            return new ClientPrincipal(
                IdentityProvider: "local-dev",
                UserId: $"dev-{mockUser.Trim().ToLowerInvariant()}",
                UserDetails: mockUser.Trim(),
                UserRoles: ["anonymous", "authenticated"]
            );
        }

        return null;
    }
}
