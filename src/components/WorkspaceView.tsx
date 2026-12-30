import React, { useCallback, useEffect, useState } from 'react';
import Editor, { type Monaco } from '@monaco-editor/react';
import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  Eye,
  FileText,
  Play,
  Radar,
  RotateCcw,
  Terminal,
  XCircle,
  Youtube,
} from 'lucide-react';
import type { LabProblem } from '../data/problems';
import {
  runCSharpTests,
  runJavaScriptTests,
  runJavaTests,
  runPythonTests,
  runSqlTests,
  type LanguageId,
  type RunExecutionResult,
} from '../runners';
import { makeDraftKey } from '../storage/progressStorage';

interface WorkspaceViewProps {
  problem: LabProblem;
  solved: boolean;
  drafts: Record<string, string>;
  onSaveDraft: (key: string, code: string) => void;
  onMarkSolved: (problem: LabProblem) => void;
  onBack: () => void;
}

function renderInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={idx}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx} style={{ color: 'var(--text-primary)' }}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export const WorkspaceView: React.FC<WorkspaceViewProps> = ({
  problem,
  solved,
  drafts,
  onSaveDraft,
  onMarkSolved,
  onBack,
}) => {
  const [lang, setLang] = useState<LanguageId>(problem.languages[0]);
  const [leftTab, setLeftTab] = useState<'brief' | 'radar' | 'solution'>('brief');
  const [running, setRunning] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [result, setResult] = useState<RunExecutionResult | null>(null);

  // Reset language & output when switching problems
  useEffect(() => {
    setLang(problem.languages[0]);
    setLeftTab('brief');
    setResult(null);
    setStatusMsg('');
  }, [problem]);

  const draftKey = makeDraftKey(problem.id, lang);
  const code = drafts[draftKey] ?? problem.starterCode[lang] ?? '';

  const handleEditorWillMount = (monaco: Monaco) => {
    monaco.editor.defineTheme('table-mesa-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '10b981', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'fb923c', fontStyle: 'bold' },
        { token: 'string', foreground: '38bdf8' },
        { token: 'number', foreground: 'a78bfa' },
      ],
      colors: {
        'editor.background': '#07090d',
        'editor.foreground': '#f8fafc',
        'editorCursor.foreground': '#f97316',
        'editor.lineHighlightBackground': '#111622',
        'editorLineNumber.foreground': '#475569',
        'editorLineNumber.activeForeground': '#f97316',
        'editor.selectionBackground': '#f9731633',
      },
    });
  };

  const handleRun = useCallback(async () => {
    if (running) return;
    setRunning(true);
    setResult(null);
    try {
      let execResult: RunExecutionResult;
      if (lang === 'javascript') {
        setStatusMsg('Running isolated V8 Web Worker...');
        execResult = await runJavaScriptTests(code, problem.tests);
      } else if (lang === 'python') {
        setStatusMsg('Preparing Pyodide CPython 3.12 WASM...');
        execResult = await runPythonTests(code, problem.tests, (m) => setStatusMsg(m));
      } else if (lang === 'csharp') {
        setStatusMsg('Preparing .NET 8 Roslyn WebAssembly...');
        execResult = await runCSharpTests(code, problem.tests, (m) => setStatusMsg(m));
      } else if (lang === 'java') {
        setStatusMsg('Preparing Java 17 OpenJDK WebAssembly...');
        execResult = await runJavaTests(code, problem.tests, (m) => setStatusMsg(m));
      } else {
        setStatusMsg('Executing SQLite WASM + EXPLAIN QUERY PLAN...');
        execResult = await runSqlTests(code, problem.sqlSetup || '', problem.tests);
      }
      setResult(execResult);
      if (execResult.passedAll) {
        onMarkSolved(problem);
      }
    } finally {
      setRunning(false);
      setStatusMsg('');
    }
  }, [code, lang, onMarkSolved, problem, running]);

  // Ctrl+Enter / Cmd+Enter shortcut to execute tests
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleRun]);

  const handleResetCode = () => {
    onSaveDraft(draftKey, problem.starterCode[lang] ?? '');
    setResult(null);
  };

  const handleLoadSolution = () => {
    const sol = problem.solutionCode[lang];
    if (sol) {
      onSaveDraft(draftKey, sol);
    }
  };

  return (
    <div className="tmr-workspace">
      {/* LEFT PANE: Problem Brief, Radar Hints & Reference Solution */}
      <section className="tmr-pane-left">
        <div className="tmr-pane-tabs">
          <div className="tmr-tab-group">
            <button className="tmr-tab" onClick={onBack} title="Back to all labs">
              <ArrowLeft size={14} />
              Labs
            </button>
            <button
              className={`tmr-tab ${leftTab === 'brief' ? 'active' : ''}`}
              onClick={() => setLeftTab('brief')}
            >
              <FileText size={14} />
              Brief
            </button>
            <button
              className={`tmr-tab ${leftTab === 'radar' ? 'active' : ''}`}
              onClick={() => setLeftTab('radar')}
            >
              <Radar size={14} />
              Radar
            </button>
            <button
              className={`tmr-tab ${leftTab === 'solution' ? 'active' : ''}`}
              onClick={() => setLeftTab('solution')}
            >
              <Eye size={14} />
              Solution
            </button>
          </div>

          <a
            href={
              problem.youtubeVideoId
                ? `https://www.youtube.com/watch?v=${problem.youtubeVideoId}`
                : `https://www.youtube.com/@table-mesa-research/search?query=${encodeURIComponent(
                    problem.title
                  )}`
            }
            target="_blank"
            rel="noreferrer"
            className="tmr-tab"
            style={{ color: '#fb7185', textDecoration: 'none' }}
          >
            <Youtube size={15} />
            Watch {problem.episode}
          </a>
        </div>

        <div className="tmr-pane-scroll">
          <div className="tmr-meta-row">
            <span className="tmr-sector-tag">
              {problem.episode} • {problem.sectorCode}
            </span>
            <span className={`tmr-diff-tag ${problem.difficulty}`}>{problem.difficulty}</span>
            <span
              className="tmr-lang-badge"
              style={{ color: 'var(--mesa-orange-bright)', borderColor: 'rgba(249,115,22,0.35)' }}
            >
              +{problem.xp} XP
            </span>
            {solved && (
              <span
                className="tmr-lang-badge"
                style={{
                  color: 'var(--emerald)',
                  background: 'var(--emerald-dim)',
                  borderColor: 'rgba(16,185,129,0.4)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <CheckCircle2 size={12} />
                SOLVED
              </span>
            )}
          </div>

          <h2 className="tmr-problem-title">{problem.title}</h2>

          {leftTab === 'brief' && (
            <div className="tmr-prose">
              {problem.description.map((para, i) => (
                <p key={i}>{renderInlineCode(para)}</p>
              ))}

              <h4
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  color: 'var(--mesa-orange-bright)',
                  letterSpacing: '0.08em',
                  marginTop: 22,
                  marginBottom: 8,
                }}
              >
                WORKED EXAMPLES
              </h4>
              {problem.examples.map((ex, i) => (
                <div key={i} className="tmr-example-box">
                  {ex}
                </div>
              ))}

              {problem.sqlSetup && (
                <>
                  <h4
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 12,
                      color: 'var(--cyan)',
                      letterSpacing: '0.08em',
                      marginTop: 22,
                      marginBottom: 8,
                    }}
                  >
                    IN-MEMORY DATABASE SCHEMA (SQLITE WASM)
                  </h4>
                  <div className="tmr-example-box" style={{ borderLeftColor: 'var(--cyan)' }}>
                    {problem.sqlSetup.trim()}
                  </div>
                </>
              )}
            </div>
          )}

          {leftTab === 'radar' && (
            <div className="tmr-radar-card">
              <h4>
                <Radar size={16} />
                TABLE MESA 3-POINT ENGINEERING RADAR
              </h4>
              <ol className="tmr-radar-list">
                {problem.radarHints.map((hint, i) => (
                  <li key={i}>{renderInlineCode(hint)}</li>
                ))}
              </ol>
            </div>
          )}

          {leftTab === 'solution' && (
            <div>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 0 }}>
                Reference solution for <strong style={{ color: 'var(--text-primary)' }}>{lang.toUpperCase()}</strong>.
                Try solving it first, or click below to load it directly into Monaco and verify the test suite!
              </p>
              <div className="tmr-example-box" style={{ borderLeftColor: 'var(--emerald)' }}>
                {problem.solutionCode[lang]}
              </div>
              <button className="tmr-btn tmr-btn-emerald" onClick={handleLoadSolution}>
                <Code2 size={14} />
                Load Reference Solution into Editor
              </button>
            </div>
          )}
        </div>
      </section>

      {/* RIGHT PANE: Monaco Code Editor + In-Browser Test Runner */}
      <section className="tmr-pane-right">
        <div className="tmr-editor-toolbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <select
              className="tmr-select"
              value={lang}
              onChange={(e) => {
                setLang(e.target.value as LanguageId);
                setResult(null);
              }}
              aria-label="Select programming language"
            >
              {problem.languages.map((l) => (
                <option key={l} value={l}>
                  {l === 'python'
                    ? 'Python 3 (Pyodide WASM)'
                    : l === 'javascript'
                    ? 'JavaScript (V8 Worker)'
                    : l === 'csharp'
                    ? 'C# 12 (.NET 8 Roslyn WASM)'
                    : l === 'java'
                    ? 'Java 17 (OpenJDK WASM)'
                    : 'SQL (SQLite WASM)'}
                </option>
              ))}
            </select>

            <button className="tmr-btn" onClick={handleResetCode} title="Reset to starter template">
              <RotateCcw size={13} />
              Reset
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="tmr-kbd-hint">
              Ctrl + Enter
            </span>
            <button
              className="tmr-btn tmr-btn-primary"
              onClick={handleRun}
              disabled={running}
              data-testid="run-tests-btn"
            >
              <Play size={14} />
              {running ? 'Running...' : 'Run & Test'}
            </button>
          </div>
        </div>

        <div className="tmr-editor-wrap">
          <Editor
            height="100%"
            language={lang}
            theme="table-mesa-dark"
            value={code}
            beforeMount={handleEditorWillMount}
            onChange={(val) => onSaveDraft(draftKey, val ?? '')}
            options={{
              fontFamily: "'JetBrains Mono', Consolas, monospace",
              fontSize: 14,
              lineHeight: 22,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              automaticLayout: true,
              padding: { top: 14, bottom: 14 },
              tabSize: lang === 'python' || lang === 'csharp' || lang === 'java' ? 4 : 2,
              roundedSelection: true,
              cursorBlinking: 'smooth',
            }}
          />
        </div>

        {/* Execution Output & Test Cases Console */}
        <div className="tmr-console">
          <div className="tmr-console-head">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Terminal size={14} color="var(--mesa-orange)" />
              <span>TEST HARNESS OUTPUT</span>
              {result && (
                <span
                  className={result.passedAll ? 'tmr-status-pass' : 'tmr-status-fail'}
                  style={{ marginLeft: 8 }}
                >
                  {result.passedAll
                    ? `ALL ${result.totalTests} TESTS PASSED (+${problem.xp} XP)`
                    : `${result.totalPassed} / ${result.totalTests} PASSED`}
                </span>
              )}
            </div>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              {running
                ? statusMsg
                : result
                ? `${result.engineLabel} • ${result.runtimeMs} ms`
                : 'Ready — executes 100% inside your browser'}
            </span>
          </div>

          <div className="tmr-console-body">
            {running && (
              <div style={{ color: 'var(--mesa-orange-bright)', padding: '12px 0' }}>
                &gt; {statusMsg || 'Executing test suite...'}
              </div>
            )}

            {!running && !result && (
              <div style={{ color: 'var(--text-muted)', padding: '8px 0', lineHeight: 1.7 }}>
                Click <strong style={{ color: 'var(--mesa-orange-bright)' }}>Run &amp; Test</strong>{' '}
                (or press <strong style={{ color: 'var(--text-primary)' }}>Ctrl+Enter</strong>) to
                execute your code against {problem.tests.length} automated test case
                {problem.tests.length > 1 ? 's' : ''} right inside your browser sandbox.
              </div>
            )}

            {!running && result && (
              <>
                {result.stderr && (
                  <div
                    className="tmr-stdout"
                    style={{ borderColor: 'var(--red)', color: '#fca5a5', marginBottom: 10 }}
                  >
                    {result.stderr}
                  </div>
                )}

                {result.results.map((tc, i) => (
                  <div key={i} className={`tmr-test-row ${tc.passed ? 'pass' : 'fail'}`}>
                    <div className="tmr-test-header">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        {tc.passed ? (
                          <CheckCircle2 size={15} color="var(--emerald)" />
                        ) : (
                          <XCircle size={15} color="var(--red)" />
                        )}
                        {tc.name}
                      </span>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                        {tc.durationMs} ms
                      </span>
                    </div>
                    {!tc.passed && (
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                        {tc.error ? (
                          <span style={{ color: '#fca5a5' }}>Error: {tc.error}</span>
                        ) : (
                          <>
                            <div>
                              Expected:{' '}
                              <span style={{ color: 'var(--emerald)' }}>{tc.expected}</span>
                            </div>
                            <div>
                              Actual:{' '}
                              <span style={{ color: 'var(--red)' }}>{tc.actual}</span>
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                ))}

                {result.sqlPreview && result.sqlPreview.columns.length > 0 && (
                  <div style={{ marginTop: 10 }}>
                    <div style={{ fontSize: 11, color: 'var(--cyan)', marginBottom: 4 }}>
                      QUERY RESULT TABLE ({result.sqlPreview.rows.length} rows)
                    </div>
                    <table className="tmr-sql-table">
                      <thead>
                        <tr>
                          {result.sqlPreview.columns.map((c, idx) => (
                            <th key={idx}>{c}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {result.sqlPreview.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx}>{cell === null ? 'NULL' : String(cell)}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {result.stdout && (
                  <div className="tmr-stdout">
                    <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginBottom: 4 }}>
                      STDOUT / EXECUTION PLAN
                    </div>
                    {result.stdout}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
