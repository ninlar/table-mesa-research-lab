import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Cpu,
  Flame,
  Play,
  Radar,
  ShieldCheck,
  Terminal,
  Youtube,
} from 'lucide-react';
import { PROBLEMS, TRACKS, type LabProblem, type TrackId } from '../data/problems';

interface CatalogViewProps {
  solvedIds: string[];
  totalXp: number;
  onSelectProblem: (problem: LabProblem) => void;
  onOpenPrivacy: () => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  solvedIds,
  totalXp,
  onSelectProblem,
  onOpenPrivacy,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<'ALL' | TrackId>('ALL');

  const filtered = useMemo(() => {
    if (selectedTrack === 'ALL') return PROBLEMS;
    return PROBLEMS.filter((p) => p.track === selectedTrack);
  }, [selectedTrack]);

  const solvedSet = useMemo(() => new Set(solvedIds), [solvedIds]);
  const pct = Math.round((solvedIds.length / PROBLEMS.length) * 100);

  return (
    <main className="tmr-container">
      {/* Hero Banner using original Table Mesa Research artwork */}
      <section className="tmr-hero">
        <div className="tmr-hero-bg" />
        <div className="tmr-hero-overlay">
          <div>
            <div className="tmr-hero-badge">
              <Flame size={13} />
              TABLE MESA RESEARCH • INTERACTIVE LAB V1.0
            </div>
            <h1>
              Watch the Visual Deep Dive.
              <br />
              <span>Build &amp; Test It In-Browser.</span>
            </h1>
            <p>
              Solve hands-on coding &amp; SQL labs paired directly with Table Mesa Research YouTube
              episodes. Write and test real Python, JavaScript, C#, Java, and SQL right in your
              browser with Monaco Editor and instant automated feedback.
            </p>
            <div className="tmr-hero-actions">
              <button
                className="tmr-btn tmr-btn-primary"
                onClick={() => onSelectProblem(PROBLEMS[0])}
              >
                <Play size={15} />
                Launch Ep. 1 Lab (BFS Maze)
              </button>
              <button
                className="tmr-btn"
                onClick={() =>
                  onSelectProblem(
                    PROBLEMS.find((p) => p.id === 'db-sql-optimizer-join') ?? PROBLEMS[0]
                  )
                }
              >
                <Terminal size={15} />
                Try Live SQL + EXPLAIN Lab
              </button>
              <a
                className="tmr-btn"
                href="https://www.youtube.com/@table-mesa-research"
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: 'none' }}
              >
                <Youtube size={15} color="#fb7185" />
                Watch Visual Deep Dives
              </a>
            </div>
          </div>

          <div className="tmr-hero-telemetry">
            <div className="tmr-telemetry-title">FACILITY TELEMETRY // STATUS</div>
            <div className="tmr-telemetry-row">
              <span>LAB PROGRESS</span>
              <span style={{ color: 'var(--emerald)' }}>
                {solvedIds.length} / {PROBLEMS.length} ({pct}%)
              </span>
            </div>
            <div className="tmr-telemetry-row">
              <span>RESEARCH XP</span>
              <span style={{ color: 'var(--mesa-orange-bright)' }}>{totalXp} XP</span>
            </div>
            <div className="tmr-telemetry-row">
              <span>LANGUAGES</span>
              <span style={{ color: 'var(--cyan)' }}>Py • JS • C# • Java • SQL</span>
            </div>
            <div className="tmr-telemetry-row">
              <span>CODE SANDBOX</span>
              <span style={{ color: 'var(--violet)' }}>In-Browser WASM</span>
            </div>
            <div className="tmr-telemetry-row">
              <span>LAB STATUS</span>
              <span style={{ color: 'var(--emerald)' }}>ONLINE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Track Filters */}
      <div className="tmr-filters">
        <div className="tmr-chip-row">
          {TRACKS.map((t) => (
            <button
              key={t.id}
              className={`tmr-chip ${selectedTrack === t.id ? 'active' : ''}`}
              onClick={() => setSelectedTrack(t.id)}
            >
              {t.sector} • {t.label}
            </button>
          ))}
        </div>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Cpu size={14} color="var(--mesa-orange)" />
          {filtered.length} interactive labs loaded
        </div>
      </div>

      {/* Labs Grid */}
      <section className="tmr-grid">
        {filtered.map((problem) => {
          const isSolved = solvedSet.has(problem.id);
          return (
            <article
              key={problem.id}
              className={`tmr-card ${isSolved ? 'solved' : ''}`}
              onClick={() => onSelectProblem(problem)}
            >
              <div className="tmr-card-top">
                <span className="tmr-sector-tag">
                  {problem.episode} • {problem.sectorCode}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {isSolved && <CheckCircle2 size={17} color="var(--emerald)" />}
                  <span className={`tmr-diff-tag ${problem.difficulty}`}>{problem.difficulty}</span>
                </div>
              </div>

              <h3>{problem.title}</h3>
              <p>{problem.summary}</p>

              <div className="tmr-card-foot">
                <div className="tmr-lang-badges">
                  {problem.languages.map((lang) => (
                    <span key={lang} className="tmr-lang-badge">
                      {lang === 'python'
                        ? 'PY'
                        : lang === 'javascript'
                        ? 'JS'
                        : lang === 'csharp'
                        ? 'C#'
                        : lang === 'java'
                        ? 'JAVA'
                        : 'SQL'}
                    </span>
                  ))}
                  <span
                    className="tmr-lang-badge"
                    style={{ color: 'var(--mesa-orange-bright)', borderColor: 'rgba(249,115,22,0.3)' }}
                  >
                    +{problem.xp} XP
                  </span>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    color: isSolved ? 'var(--emerald)' : 'var(--mesa-orange-bright)',
                    fontWeight: 700,
                  }}
                >
                  {isSolved ? 'Revisit' : 'Open Lab'}
                  <ChevronRight size={14} />
                </span>
              </div>
            </article>
          );
        })}
      </section>

      {/* Bottom Companion Callout */}
      <section
        style={{
          marginTop: 34,
          padding: '18px 22px',
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Radar size={20} color="var(--mesa-orange)" />
          <div style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>
              Built for Visual Learners &amp; Systems Engineers:
            </strong>{' '}
            Every lab pairs with a Table Mesa Research video walkthrough, a 3-point engineering
            radar, and instant in-browser test execution—sign in with GitHub anytime to sync your
            progress across devices.
          </div>
        </div>
      </section>
      {/* Site Footer */}
      <footer
        style={{
          marginTop: 28,
          paddingTop: 18,
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          fontFamily: 'var(--font-mono)',
          fontSize: 12,
          color: 'var(--text-muted)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
          <span>© {new Date().getFullYear()} Table Mesa Research • Interactive CS Lab</span>
          <span style={{ opacity: 0.4 }}>•</span>
          <span>
            Java runtime powered by{' '}
            <a
              href="https://cheerpj.com"
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--text-secondary)', textDecoration: 'underline' }}
            >
              CheerpJ
            </a>
          </span>
        </div>
        <button
          className="tmr-nav-btn"
          onClick={onOpenPrivacy}
          style={{ fontSize: 12, padding: '5px 10px' }}
        >
          <ShieldCheck size={14} color="var(--emerald)" />
          Privacy Policy (We Don&apos;t Collect Data)
        </button>
      </footer>
    </main>
  );
};
