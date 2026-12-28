import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Cloud,
  CloudOff,
  Github,
  Layers,
  Loader2,
  LogOut,
  RefreshCw,
  Trash2,
  X,
  Youtube,
} from 'lucide-react';
import { PROBLEMS, type LabProblem } from './data/problems';
import { CatalogView } from './components/CatalogView';
import { WorkspaceView } from './components/WorkspaceView';
import { PrivacyView } from './components/PrivacyView';
import {
  AzureProgressStorage,
  defaultProgressStorage,
  type CloudSyncStatus,
  type ProgressStorageAdapter,
  type UserProgressState,
} from './storage/progressStorage';
import {
  fetchSwaAuth,
  getGitHubLoginUrl,
  getLogoutUrl,
  type SwaClientPrincipal,
} from './storage/azureAuth';

function getProblemFromHash(): LabProblem | null {
  const hash = window.location.hash;
  const match = hash.match(/^#\/lab\/([a-z0-9-]+)$/i);
  if (!match) return null;
  return PROBLEMS.find((p) => p.id === match[1]) ?? null;
}

function isPrivacyHash(): boolean {
  return window.location.hash.toLowerCase() === '#/privacy';
}

export const App: React.FC = () => {
  const [activeProblem, setActiveProblem] = useState<LabProblem | null>(() =>
    getProblemFromHash()
  );
  const [showPrivacy, setShowPrivacy] = useState<boolean>(() => isPrivacyHash());
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [swaAuthAvailable, setSwaAuthAvailable] = useState(false);
  const [user, setUser] = useState<SwaClientPrincipal | null>(null);
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>('local');
  const [progress, setProgress] = useState<UserProgressState>({
    solvedIds: [],
    drafts: {},
    totalXp: 0,
    lastUpdatedIso: '',
  });

  const azureStorageRef = useRef<AzureProgressStorage | null>(null);

  const xpByProblemId = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of PROBLEMS) map[p.id] = p.xp;
    return map;
  }, []);

  const activeStorage: ProgressStorageAdapter =
    user && azureStorageRef.current ? azureStorageRef.current : defaultProgressStorage;

  // 1. Load local progress immediately (<1 ms), then check Azure SWA auth in background
  useEffect(() => {
    let cancelled = false;

    defaultProgressStorage.load().then((localState) => {
      if (!cancelled) setProgress(localState);
    });

    fetchSwaAuth().then(async ({ swaAuthAvailable: available, user: principal }) => {
      if (cancelled) return;
      setSwaAuthAvailable(available);
      setUser(principal);

      if (principal) {
        const adapter = new AzureProgressStorage((status) => {
          if (!cancelled) setSyncStatus(status);
        });
        azureStorageRef.current = adapter;

        const merged = await adapter.syncFromCloud(xpByProblemId);
        if (!cancelled) setProgress(merged);
      } else {
        setSyncStatus('local');
      }
    });

    return () => {
      cancelled = true;
      azureStorageRef.current?.dispose();
    };
  }, [xpByProblemId]);

  // Sync with browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      setShowPrivacy(isPrivacyHash());
      setActiveProblem(getProblemFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openProblem = useCallback((p: LabProblem) => {
    window.location.hash = `#/lab/${p.id}`;
    setShowPrivacy(false);
    setActiveProblem(p);
  }, []);

  const openPrivacy = useCallback(() => {
    window.location.hash = '#/privacy';
    setActiveProblem(null);
    setShowPrivacy(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goHome = useCallback(() => {
    window.location.hash = '#/';
    setShowPrivacy(false);
    setActiveProblem(null);
  }, []);

  // Draft edits stay 100% local so typing never wakes Azure SQL or burns vCore-seconds
  const handleSaveDraft = useCallback(
    (key: string, code: string) => {
      setProgress((prev) => {
        const next: UserProgressState = {
          ...prev,
          drafts: { ...prev.drafts, [key]: code },
        };
        void activeStorage.save(next, { syncCloud: false });
        return next;
      });
    },
    [activeStorage]
  );

  // Solving a lab saves locally AND syncs solved labs + drafts to Azure SQL in the background
  const handleMarkSolved = useCallback(
    (problem: LabProblem) => {
      setProgress((prev) => {
        if (prev.solvedIds.includes(problem.id)) return prev;
        const next: UserProgressState = {
          ...prev,
          solvedIds: [...prev.solvedIds, problem.id],
          totalXp: prev.totalXp + problem.xp,
        };
        void activeStorage.save(next, { syncCloud: true });
        return next;
      });
    },
    [activeStorage]
  );

  const handleManualSync = useCallback(async () => {
    if (!azureStorageRef.current) return;
    const saved = await azureStorageRef.current.pushToCloud(progress);
    if (saved) setProgress(saved);
  }, [progress]);

  const handleSignInClick = useCallback(() => {
    if (swaAuthAvailable) {
      window.location.href = getGitHubLoginUrl();
      return;
    }
    setAuthNotice(
      'GitHub Sign-In activates automatically once deployed to Azure Static Web Apps (or via `swa start`). Your progress is saved locally in this browser.'
    );
  }, [swaAuthAvailable]);

  const handleResetAll = async () => {
    const msg = user
      ? 'Reset all saved progress and code drafts locally AND in Azure SQL?'
      : 'Reset all locally saved progress and code drafts?';
    if (!window.confirm(msg)) return;
    const clean = await activeStorage.reset();
    setProgress(clean);
  };

  const renderSyncPill = () => {
    if (!user) {
      return (
        <button
          className="tmr-auth-btn"
          onClick={handleSignInClick}
          title={
            swaAuthAvailable
              ? 'Sign in with GitHub to sync progress to Azure SQL'
              : 'Activates automatically on Azure Static Web Apps'
          }
        >
          <Github size={14} />
          <span>Sign In</span>
        </button>
      );
    }

    const syncLabel =
      syncStatus === 'syncing'
        ? 'Syncing…'
        : syncStatus === 'waking'
          ? 'Waking SQL…'
          : syncStatus === 'offline'
            ? 'Local Only'
            : 'Azure Synced';

    return (
      <div className="tmr-user-pill">
        <span className="tmr-user-name" title={`Signed in via ${user.identityProvider}`}>
          @{user.userDetails}
        </span>
        <button
          className={`tmr-sync-badge ${syncStatus}`}
          onClick={handleManualSync}
          title="Click to sync code drafts to Azure SQL now"
        >
          {syncStatus === 'syncing' || syncStatus === 'waking' ? (
            <Loader2 size={12} className="tmr-spin" />
          ) : syncStatus === 'offline' ? (
            <CloudOff size={12} />
          ) : (
            <Cloud size={12} />
          )}
          <span>{syncLabel}</span>
          {syncStatus === 'synced' && <RefreshCw size={10} style={{ opacity: 0.7 }} />}
        </button>
        <a
          className="tmr-logout-link"
          href={getLogoutUrl()}
          title="Sign out"
        >
          <LogOut size={13} />
        </a>
      </div>
    );
  };

  return (
    <div>
      <header className="tmr-header">
        <button className="tmr-brand" onClick={goHome}>
          <img
            src="/assets/table-mesa-research-avatar.png"
            alt="Table Mesa Research Logo"
          />
          <div>
            <div className="tmr-brand-title">TABLE MESA RESEARCH</div>
            <div className="tmr-brand-sub">INTERACTIVE CS LAB</div>
          </div>
        </button>

        <nav className="tmr-nav-links">
          <button
            className={`tmr-nav-btn ${!activeProblem && !showPrivacy ? 'active' : ''}`}
            onClick={goHome}
          >
            <Layers size={14} />
            All Labs ({PROBLEMS.length})
          </button>
          <a
            className="tmr-nav-btn"
            href="https://www.youtube.com/@table-mesa-research"
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <Youtube size={14} color="#fb7185" />
            YouTube Channel
          </a>
        </nav>

        <div className="tmr-header-stats">
          <div className="tmr-stat-pill solved">
            <CheckCircle2 size={14} />
            {progress.solvedIds.length}/{PROBLEMS.length}
          </div>
          <div className="tmr-stat-pill xp">
            <Award size={14} />
            {progress.totalXp} XP
          </div>
          {renderSyncPill()}
          {progress.solvedIds.length > 0 && (
            <button
              className="tmr-nav-btn"
              onClick={handleResetAll}
              title="Reset saved progress"
              style={{ padding: '6px 8px' }}
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </header>

      {authNotice && (
        <div
          style={{
            background: 'var(--bg-panel)',
            borderBottom: '1px solid rgba(56, 189, 248, 0.35)',
            padding: '10px 22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            fontSize: 12.5,
            fontFamily: 'var(--font-mono)',
            color: 'var(--cyan)',
          }}
        >
          <span>{authNotice}</span>
          <button
            className="tmr-btn"
            onClick={() => setAuthNotice(null)}
            style={{ padding: '4px 8px' }}
            aria-label="Dismiss notice"
          >
            <X size={13} />
          </button>
        </div>
      )}

      {showPrivacy ? (
        <PrivacyView onBack={goHome} />
      ) : activeProblem ? (
        <WorkspaceView
          problem={activeProblem}
          solved={progress.solvedIds.includes(activeProblem.id)}
          drafts={progress.drafts}
          onSaveDraft={handleSaveDraft}
          onMarkSolved={handleMarkSolved}
          onBack={goHome}
        />
      ) : (
        <CatalogView
          solvedIds={progress.solvedIds}
          totalXp={progress.totalXp}
          onSelectProblem={openProblem}
          onOpenPrivacy={openPrivacy}
        />
      )}
    </div>
  );
};

export default App;
