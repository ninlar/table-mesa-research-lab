import type { LanguageId } from '../runners/types';

export interface UserProgressState {
  solvedIds: string[];
  drafts: Record<string, string>; // key = `${problemId}:${lang}`
  totalXp: number;
  lastUpdatedIso: string;
}

export type CloudSyncStatus = 'local' | 'syncing' | 'synced' | 'waking' | 'offline';

export interface SaveOptions {
  /**
   * When true and signed in, pushes progress to Azure SQL via POST /api/progress.
   * Defaults to false so editor keystrokes stay 100% local and never burn Azure SQL vCore-seconds!
   */
  syncCloud?: boolean;
}

/**
 * Storage Adapter Interface:
 * Local-First cache with optional background cloud sync to Azure Static Web Apps + Azure SQL.
 */
export interface ProgressStorageAdapter {
  readonly modeLabel: string;
  load(): Promise<UserProgressState>;
  save(state: UserProgressState, options?: SaveOptions): Promise<void>;
  reset(): Promise<UserProgressState>;
}

const STORAGE_KEY = 'tmr_lab_progress_v1';

const EMPTY_STATE: UserProgressState = {
  solvedIds: [],
  drafts: {},
  totalXp: 0,
  lastUpdatedIso: new Date().toISOString(),
};

export class LocalProgressStorage implements ProgressStorageAdapter {
  readonly modeLabel = 'Local-First Cache (Sign in with GitHub for Azure SQL Sync)';

  async load(): Promise<UserProgressState> {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...EMPTY_STATE };
      const parsed = JSON.parse(raw) as Partial<UserProgressState>;
      return {
        solvedIds: Array.isArray(parsed.solvedIds) ? parsed.solvedIds : [],
        drafts: parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {},
        totalXp: typeof parsed.totalXp === 'number' ? parsed.totalXp : 0,
        lastUpdatedIso: parsed.lastUpdatedIso || new Date().toISOString(),
      };
    } catch {
      return { ...EMPTY_STATE };
    }
  }

  async save(state: UserProgressState): Promise<void> {
    try {
      const payload: UserProgressState = {
        ...state,
        lastUpdatedIso: new Date().toISOString(),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors in private browsing
    }
  }

  async reset(): Promise<UserProgressState> {
    window.localStorage.removeItem(STORAGE_KEY);
    return { ...EMPTY_STATE, lastUpdatedIso: new Date().toISOString() };
  }
}

/**
 * Local-First write-through adapter backed by Azure Static Web Apps Managed C# Functions
 * (`/api/progress`) + Azure SQL Database Free Offer.
 *
 * Designed specifically for Azure SQL Free Offer auto-pause:
 * - Reads/writes `localStorage` immediately so UI is always <1 ms.
 * - Only contacts Azure SQL on Sign-In, Lab Solve, or manual Sync click.
 * - Automatically retries in the background if Azure SQL returns 503 `DB_WAKING`.
 */
export class AzureProgressStorage implements ProgressStorageAdapter {
  readonly modeLabel = 'Azure Static Web Apps (.NET 8 C# API) + Azure SQL Free Offer';
  private readonly local = new LocalProgressStorage();
  private readonly onStatus: (status: CloudSyncStatus) => void;
  private retryTimer: number | null = null;

  constructor(onStatus: (status: CloudSyncStatus) => void) {
    this.onStatus = onStatus;
  }

  async load(): Promise<UserProgressState> {
    return this.local.load();
  }

  /**
   * Fetches cloud progress from Azure SQL and union-merges it with local progress
   * so switching devices never overwrites solved labs.
   */
  async syncFromCloud(xpByProblemId: Record<string, number>): Promise<UserProgressState> {
    const localState = await this.local.load();
    this.onStatus('syncing');

    const cloud = await this.fetchWithWakeRetry<UserProgressState>('/api/progress', {
      method: 'GET',
    });

    if (!cloud) {
      return localState;
    }

    const mergedSolved = Array.from(
      new Set([...(cloud.solvedIds ?? []), ...(localState.solvedIds ?? [])])
    );

    // Keep cloud drafts, overlaid by any non-empty local drafts
    const mergedDrafts: Record<string, string> = {
      ...(cloud.drafts ?? {}),
      ...(localState.drafts ?? {}),
    };

    const computedXp = mergedSolved.reduce((sum, id) => sum + (xpByProblemId[id] ?? 0), 0);
    const mergedState: UserProgressState = {
      solvedIds: mergedSolved,
      drafts: mergedDrafts,
      totalXp: Math.max(computedXp, cloud.totalXp ?? 0, localState.totalXp ?? 0),
      lastUpdatedIso: new Date().toISOString(),
    };

    await this.local.save(mergedState);

    // Push back to Azure SQL only if local had solved labs or drafts missing from cloud
    const cloudSolvedSet = new Set(cloud.solvedIds ?? []);
    const hasLocalOnlySolved = mergedSolved.some((id) => !cloudSolvedSet.has(id));
    const hasLocalOnlyDrafts = Object.keys(localState.drafts ?? {}).some(
      (k) => (cloud.drafts ?? {})[k] !== localState.drafts[k]
    );

    if (hasLocalOnlySolved || hasLocalOnlyDrafts) {
      await this.pushToCloud(mergedState);
    } else {
      this.onStatus('synced');
    }

    return mergedState;
  }

  async save(state: UserProgressState, options?: SaveOptions): Promise<void> {
    await this.local.save(state);
    if (options?.syncCloud) {
      void this.pushToCloud(state);
    }
  }

  async pushToCloud(state: UserProgressState): Promise<UserProgressState | null> {
    this.onStatus('syncing');
    const saved = await this.fetchWithWakeRetry<UserProgressState>('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        solvedIds: state.solvedIds,
        drafts: state.drafts,
        totalXp: state.totalXp,
      }),
    });

    if (saved) {
      await this.local.save(saved);
      this.onStatus('synced');
    }
    return saved;
  }

  async reset(): Promise<UserProgressState> {
    const clean = await this.local.reset();
    try {
      this.onStatus('syncing');
      const res = await fetch('/api/progress', {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      this.onStatus(res.ok ? 'synced' : 'offline');
    } catch {
      this.onStatus('offline');
    }
    return clean;
  }

  dispose(): void {
    if (this.retryTimer !== null) {
      window.clearTimeout(this.retryTimer);
      this.retryTimer = null;
    }
  }

  private async fetchWithWakeRetry<T>(
    url: string,
    init: RequestInit,
    attempt = 1
  ): Promise<T | null> {
    try {
      const res = await fetch(url, {
        ...init,
        credentials: 'same-origin',
      });

      if (res.ok) {
        this.onStatus('synced');
        return (await res.json()) as T;
      }

      if (res.status === 503 && attempt <= 3) {
        let code = '';
        try {
          const body = (await res.json()) as { code?: string };
          code = body.code ?? '';
        } catch {
          // ignore
        }

        if (code === 'DB_WAKING') {
          this.onStatus('waking');
          await new Promise<void>((resolve) => {
            this.retryTimer = window.setTimeout(resolve, 7500);
          });
          return this.fetchWithWakeRetry<T>(url, init, attempt + 1);
        }
      }

      this.onStatus('offline');
      return null;
    } catch {
      this.onStatus('offline');
      return null;
    }
  }
}

export function makeDraftKey(problemId: string, lang: LanguageId): string {
  return `${problemId}:${lang}`;
}

export const defaultProgressStorage = new LocalProgressStorage();
