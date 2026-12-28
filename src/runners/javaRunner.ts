import type { LabTestCase, RunExecutionResult } from './types';

let iframe: HTMLIFrameElement | null = null;
let iframeReadyPromise: Promise<HTMLIFrameElement> | null = null;
let warm = false;
let reqId = 0;

function destroySandbox() {
  if (iframe) {
    iframe.remove();
    iframe = null;
  }
  iframeReadyPromise = null;
  warm = false;
}

function getSandboxIframe(): Promise<HTMLIFrameElement> {
  if (iframeReadyPromise) return iframeReadyPromise;

  iframeReadyPromise = new Promise<HTMLIFrameElement>((resolve, reject) => {
    const el = document.createElement('iframe');
    el.src = '/java-runner/sandbox.html';
    el.title = 'Table Mesa Java 17 Sandbox';
    el.style.display = 'none';
    el.setAttribute('aria-hidden', 'true');

    const loadTimer = window.setTimeout(() => {
      window.removeEventListener('message', onReady);
      destroySandbox();
      reject(new Error('Timed out loading Java sandbox iframe.'));
    }, 20000);

    const onReady = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === 'tmr-java-ready' && e.source === el.contentWindow) {
        window.clearTimeout(loadTimer);
        window.removeEventListener('message', onReady);
        iframe = el;
        resolve(el);
      }
    };

    window.addEventListener('message', onReady);
    document.body.appendChild(el);
  });

  return iframeReadyPromise;
}

export async function runJavaTests(
  code: string,
  tests: LabTestCase[],
  onStatus?: (msg: string) => void
): Promise<RunExecutionResult> {
  let el: HTMLIFrameElement;
  try {
    onStatus?.(
      warm
        ? 'Sending code to Java 17 OpenJDK WASM sandbox...'
        : 'Loading Java 17 OpenJDK sandbox (CheerpJ CDN)...'
    );
    el = await getSandboxIframe();
  } catch (err) {
    return {
      passedAll: false,
      totalPassed: 0,
      totalTests: tests.length,
      results: tests.map((t) => ({
        name: t.name,
        passed: false,
        expected: JSON.stringify(t.expected),
        error: String((err as Error)?.message || err),
        durationMs: 0,
      })),
      stdout: '',
      stderr: String((err as Error)?.message || err),
      runtimeMs: 0,
      engineLabel: 'Java 17 (OpenJDK WASM • Powered by CheerpJ)',
    };
  }

  return new Promise<RunExecutionResult>((resolve) => {
    const id = ++reqId;
    // Allow generous time for initial OpenJDK 17 CDN download and in-WASM javac compilation;
    // still kills infinite loops cleanly by resetting the sandbox iframe.
    const timeoutMs = warm ? 60000 : 90000;

    const timer = window.setTimeout(() => {
      window.removeEventListener('message', onMessage);
      destroySandbox();
      resolve({
        passedAll: false,
        totalPassed: 0,
        totalTests: tests.length,
        results: tests.map((t) => ({
          name: t.name,
          passed: false,
          error: 'Time Limit Exceeded (Java sandbox reset safely)',
          durationMs: timeoutMs,
        })),
        stdout: '',
        stderr: `Execution timed out after ${timeoutMs / 1000}s and the Java 17 sandbox was cleanly reset.`,
        runtimeMs: timeoutMs,
        engineLabel: 'Java 17 (OpenJDK WASM • Powered by CheerpJ)',
      });
    }, timeoutMs);

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== el.contentWindow) return;
      if (e.data?.type === 'tmr-java-status') {
        onStatus?.(e.data.message);
        return;
      }
      if (e.data?.type === 'tmr-java-result' && e.data.id === id) {
        window.clearTimeout(timer);
        window.removeEventListener('message', onMessage);
        warm = true;
        resolve(e.data.result as RunExecutionResult);
      }
    };

    window.addEventListener('message', onMessage);
    el.contentWindow?.postMessage(
      {
        type: 'tmr-java-run',
        id,
        code,
        tests: tests.map((t) => ({
          name: t.name,
          javaCheck: t.javaCheck ?? '',
          expected: t.expected,
        })),
      },
      window.location.origin
    );
  });
}
