import type { LabTestCase, RunExecutionResult } from './types';

const JS_WORKER_SOURCE = `
self.onmessage = function(e) {
  const { code, tests } = e.data;
  const logs = [];
  const origLog = console.log;
  console.log = (...args) => {
    logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
  };

  const tStart = performance.now();
  const results = [];
  let fatalError = null;

  const deepEq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  try {
    // Evaluate user code once into a function scope and return test runner
    for (const tc of tests) {
      const t0 = performance.now();
      try {
        const fn = new Function(code + "\\n;return (" + tc.jsCheck + ");");
        const actual = fn();
        const passed = deepEq(actual, tc.expected);
        results.push({
          name: tc.name,
          passed,
          expected: JSON.stringify(tc.expected),
          actual: JSON.stringify(actual),
          durationMs: Math.round((performance.now() - t0) * 100) / 100,
        });
      } catch (err) {
        results.push({
          name: tc.name,
          passed: false,
          expected: JSON.stringify(tc.expected),
          error: err && err.message ? err.message : String(err),
          durationMs: Math.round((performance.now() - t0) * 100) / 100,
        });
      }
    }
  } catch (err) {
    fatalError = err && err.message ? err.message : String(err);
  } finally {
    console.log = origLog;
  }

  const totalPassed = results.filter(r => r.passed).length;
  self.postMessage({
    passedAll: !fatalError && results.length > 0 && totalPassed === results.length,
    totalPassed,
    totalTests: results.length,
    results,
    stdout: logs.join('\\n'),
    stderr: fatalError || undefined,
    runtimeMs: Math.round((performance.now() - tStart) * 100) / 100,
    engineLabel: 'JavaScript (V8 Web Worker)',
  });
};
`;

export function runJavaScriptTests(
  code: string,
  tests: LabTestCase[],
  timeoutMs = 3500
): Promise<RunExecutionResult> {
  return new Promise((resolve) => {
    const blob = new Blob([JS_WORKER_SOURCE], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);

    const timer = window.setTimeout(() => {
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({
        passedAll: false,
        totalPassed: 0,
        totalTests: tests.length,
        results: tests.map((t) => ({
          name: t.name,
          passed: false,
          error: `Time Limit Exceeded (${timeoutMs}ms) — infinite loop terminated safely!`,
          durationMs: timeoutMs,
        })),
        stdout: '',
        stderr: `Execution aborted after ${timeoutMs}ms inside isolated Web Worker.`,
        runtimeMs: timeoutMs,
        engineLabel: 'JavaScript (V8 Web Worker)',
      });
    }, timeoutMs);

    worker.onmessage = (ev) => {
      window.clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(ev.data as RunExecutionResult);
    };

    worker.onerror = (err) => {
      window.clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({
        passedAll: false,
        totalPassed: 0,
        totalTests: tests.length,
        results: [],
        stdout: '',
        stderr: err.message || 'JavaScript syntax/runtime error',
        runtimeMs: 0,
        engineLabel: 'JavaScript (V8 Web Worker)',
      });
    };

    worker.postMessage({ code, tests });
  });
}
