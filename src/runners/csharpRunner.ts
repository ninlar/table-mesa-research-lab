import type { LabTestCase, RunExecutionResult } from './types';

let worker: Worker | null = null;
let ready = false;
let reqId = 0;

function getWorker(): Worker {
  if (!worker) {
    worker = new Worker('/csharp-runner/worker.js', { type: 'module' });
  }
  return worker;
}

export function runCSharpTests(
  code: string,
  tests: LabTestCase[],
  onStatus?: (msg: string) => void
): Promise<RunExecutionResult> {
  return new Promise((resolve) => {
    const w = getWorker();
    const id = ++reqId;
    // Allow generous first-load time for downloading .NET 8 + Roslyn WASM (~6.5 MB compressed),
    // and strict 12s timeout on subsequent runs to kill infinite loops cleanly!
    const timeoutMs = ready ? 12000 : 60000;

    const timer = window.setTimeout(() => {
      if (worker) {
        worker.terminate();
        worker = null;
        ready = false;
      }
      resolve({
        passedAll: false,
        totalPassed: 0,
        totalTests: tests.length,
        results: tests.map((t) => ({
          name: t.name,
          passed: false,
          error: 'Time Limit Exceeded (killed infinite loop inside C# WebAssembly Worker)',
          durationMs: timeoutMs,
        })),
        stdout: '',
        stderr: `Execution timed out after ${timeoutMs / 1000}s and the C# WebAssembly Worker was terminated safely.`,
        runtimeMs: timeoutMs,
        engineLabel: 'C# 12 / .NET 8 Roslyn WASM',
      });
    }, timeoutMs);

    const onMessage = (e: MessageEvent) => {
      if (e.data?.type === 'status') {
        onStatus?.(e.data.message);
        return;
      }
      if (e.data?.type === 'result' && e.data.id === id) {
        window.clearTimeout(timer);
        w.removeEventListener('message', onMessage);
        w.removeEventListener('error', onError);
        ready = true;
        resolve(e.data.result as RunExecutionResult);
      }
    };

    const onError = (err: ErrorEvent) => {
      window.clearTimeout(timer);
      w.removeEventListener('message', onMessage);
      w.removeEventListener('error', onError);
      if (worker) {
        worker.terminate();
        worker = null;
        ready = false;
      }
      resolve({
        passedAll: false,
        totalPassed: 0,
        totalTests: tests.length,
        results: tests.map((t) => ({
          name: t.name,
          passed: false,
          error: err.message || 'C# Worker crashed',
          durationMs: 0,
        })),
        stdout: '',
        stderr: `C# WebAssembly Worker error: ${err.message || 'Unknown error'}`,
        runtimeMs: 0,
        engineLabel: 'C# 12 / .NET 8 Roslyn WASM',
      });
    };

    w.addEventListener('message', onMessage);
    w.addEventListener('error', onError);
    w.postMessage({ id, code, tests });
  });
}
