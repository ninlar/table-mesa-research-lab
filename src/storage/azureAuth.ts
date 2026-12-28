export interface SwaClientPrincipal {
  identityProvider: string;
  userId: string;
  userDetails: string;
  userRoles: string[];
}

export interface SwaAuthCheckResult {
  /** True when hosted on Azure Static Web Apps (or `swa start` local emulator). */
  swaAuthAvailable: boolean;
  user: SwaClientPrincipal | null;
}

/**
 * Queries Azure Static Web Apps' built-in `/.auth/me` endpoint.
 * Gracefully returns `{ swaAuthAvailable: false, user: null }` when running
 * under plain `vite dev` without the SWA CLI emulator.
 */
export async function fetchSwaAuth(): Promise<SwaAuthCheckResult> {
  try {
    const res = await fetch('/.auth/me', {
      method: 'GET',
      credentials: 'same-origin',
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) {
      return { swaAuthAvailable: false, user: null };
    }

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      // Vite SPA fallback returned index.html instead of SWA auth JSON
      return { swaAuthAvailable: false, user: null };
    }

    const data = (await res.json()) as { clientPrincipal?: SwaClientPrincipal | null };
    const principal = data?.clientPrincipal ?? null;
    const isAuthenticated =
      principal !== null &&
      Array.isArray(principal.userRoles) &&
      principal.userRoles.includes('authenticated');

    return {
      swaAuthAvailable: true,
      user: isAuthenticated ? principal : null,
    };
  } catch {
    return { swaAuthAvailable: false, user: null };
  }
}

export function getGitHubLoginUrl(): string {
  const redirect = encodeURIComponent(window.location.pathname + window.location.hash);
  return `/.auth/login/github?post_login_redirect_uri=${redirect}`;
}

export function getLogoutUrl(): string {
  return '/.auth/logout?post_logout_redirect_uri=/';
}
