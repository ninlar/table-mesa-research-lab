import React from 'react';
import { ArrowLeft, Cpu, Database, Lock, ShieldCheck } from 'lucide-react';

interface PrivacyViewProps {
  onBack: () => void;
}

export const PrivacyView: React.FC<PrivacyViewProps> = ({ onBack }) => {
  return (
    <main className="tmr-container" style={{ maxWidth: 860 }}>
      <button
        className="tmr-btn"
        onClick={onBack}
        style={{ marginBottom: 20 }}
      >
        <ArrowLeft size={14} />
        Back to All Labs
      </button>

      <article
        style={{
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: 'clamp(20px, 4vw, 34px)',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '5px 12px',
            borderRadius: 999,
            background: 'var(--emerald-dim)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            color: 'var(--emerald)',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.08em',
            marginBottom: 14,
          }}
        >
          <ShieldCheck size={13} />
          PRIVACY FIRST • ZERO TRACKING
        </div>

        <h1
          style={{
            margin: '0 0 8px',
            fontFamily: 'var(--font-display)',
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          Privacy Policy
        </h1>
        <p
          style={{
            margin: '0 0 26px',
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            color: 'var(--text-muted)',
          }}
        >
          Table Mesa Research Interactive CS Lab • Effective December 2026
        </p>

        <div className="tmr-prose">
          <p>
            <strong>Short version:</strong> We do <strong>not</strong> collect, sell, rent, or
            monetize your personal data. There are no ads, no third-party analytics scripts, no
            behavioral tracking cookies, and no marketing emails.
          </p>

          <div style={{ display: 'grid', gap: 14, margin: '24px 0' }}>
            <div className="tmr-test-row pass">
              <div className="tmr-test-header">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Cpu size={16} color="var(--emerald)" />
                  1. All Code Runs Locally in Your Browser
                </span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Every language supported on this site (Python, JavaScript, C#, Java, and SQL)
                compiles and executes inside your own browser&apos;s WebAssembly / Web Worker
                sandbox. Code you type and test is never sent to a remote execution server.
              </div>
            </div>

            <div className="tmr-test-row" style={{ borderLeft: '3px solid var(--cyan)' }}>
              <div className="tmr-test-header">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Lock size={16} color="var(--cyan)" />
                  2. Anonymous Use Stores Zero Data on Our Servers
                </span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                You can use every lab on Table Mesa Research without creating an account. By
                default, your completed labs, XP, and code drafts are stored strictly in your own
                browser&apos;s <code>localStorage</code> and never leave your device. You can wipe
                that local storage at any time using the reset button in the header or your browser
                settings.
              </div>
            </div>

            <div className="tmr-test-row" style={{ borderLeft: '3px solid var(--mesa-orange)' }}>
              <div className="tmr-test-header">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Database size={16} color="var(--mesa-orange)" />
                  3. Optional GitHub Sign-In (Cross-Device Sync Only)
                </span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Signing in with GitHub is 100% optional. If you choose to sign in so your progress
                syncs across devices, authentication is handled by Azure Static Web Apps using a
                strictly necessary session cookie. We store only your GitHub user ID, public handle,
                completed lab IDs, XP total, and saved code drafts—nothing else. We never request
                access to your repositories, never collect email lists, and you can delete all of
                your synced records at any time with the Reset Progress button.
              </div>
            </div>

            <div className="tmr-test-row" style={{ borderLeft: '3px solid var(--violet)' }}>
              <div className="tmr-test-header">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <ShieldCheck size={16} color="var(--violet)" />
                  4. Static Third-Party Runtime CDNs
                </span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                To run editors and compilers inside your browser without server execution, your
                browser fetches open static runtime bundles from public CDNs (jsDelivr for Monaco
                Editor &amp; Pyodide, Google Fonts for typography, and{' '}
                <a
                  href="https://cheerpj.com"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: 'var(--mesa-orange-bright)', textDecoration: 'underline' }}
                >
                  CheerpJ
                </a>{' '}
                CDN only when you choose to run Java). Those requests are used solely to load static
                runtime files.
              </div>
            </div>
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 0 }}>
            Questions about this policy? Reach out via the{' '}
            <a
              href="https://www.youtube.com/@table-mesa-research"
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--mesa-orange-bright)', textDecoration: 'none' }}
            >
              Table Mesa Research YouTube channel
            </a>
            .
          </p>
        </div>
      </article>
    </main>
  );
};
