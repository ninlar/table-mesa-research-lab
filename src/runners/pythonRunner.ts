import type { LabTestCase, RunExecutionResult } from './types';

const PYODIDE_WORKER_SOURCE = `
let pyodideReady = null;

async function ensurePyodide() {
  if (!pyodideReady) {
    self.postMessage({ type: 'status', message: 'Booting CPython 3.12 WebAssembly (Pyodide)...' });
    importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
    pyodideReady = loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
    });
  }
  return await pyodideReady;
}

self.onmessage = async function(e) {
  const { id, code, tests } = e.data;
  try {
    const pyodide = await ensurePyodide();
    self.postMessage({ type: 'status', message: 'Executing Python test suite in WASM...' });

    pyodide.globals.set('_TMR_USER_CODE', code);
    pyodide.globals.set('_TMR_TESTS_JSON', JSON.stringify(tests));

    const harness = \`
import io, json, sys, time, traceback

def _tmr_run_all(user_code, tests_json):
    tests = json.loads(tests_json)
    stdout_buf = io.StringIO()
    old_stdout = sys.stdout
    sys.stdout = stdout_buf
    t_total = time.perf_counter()
    ns = {}
    results = []
    fatal = None
    try:
        exec(compile(user_code, '<solution.py>', 'exec'), ns)
        for tc in tests:
            t0 = time.perf_counter()
            try:
                actual = eval(tc['pyCheck'], ns)
                expected = tc['expected']
                passed = (actual == expected)
                results.append({
                    'name': tc['name'],
                    'passed': bool(passed),
                    'expected': json.dumps(expected),
                    'actual': json.dumps(actual, default=str),
                    'durationMs': round((time.perf_counter() - t0) * 1000, 2),
                })
            except Exception as ex:
                results.append({
                    'name': tc['name'],
                    'passed': False,
                    'expected': json.dumps(tc['expected']),
                    'error': f'{type(ex).__name__}: {ex}',
                    'durationMs': round((time.perf_counter() - t0) * 1000, 2),
                })
    except Exception:
        fatal = traceback.format_exc(limit=3)
    finally:
        sys.stdout = old_stdout

    total_passed = sum(1 for r in results if r['passed'])
    return json.dumps({
        'passedAll': (fatal is None) and len(results) > 0 and total_passed == len(results),
        'totalPassed': total_passed,
        'totalTests': len(results),
        'results': results,
        'stdout': stdout_buf.getvalue(),
        'stderr': fatal,
        'runtimeMs': round((time.perf_counter() - t_total) * 1000, 2),
        'engineLabel': 'Pyodide CPython 3.12 WASM',
    })

_tmr_run_all(_TMR_USER_CODE, _TMR_TESTS_JSON)
\`;

    const jsonStr = await pyodide.runPythonAsync(harness);
    self.postMessage({ type: 'result', id, payload: JSON.parse(jsonStr) });
  } catch (err) {
    self.postMessage({
      type: 'result',
      id,
      payload: {
        passedAll: false,
        totalPassed: 0,
        totalTests: tests.length,
        results: [],
        stdout: '',
        stderr: err && err.message ? err.message : String(err),
        runtimeMs: 0,
        engineLabel: 'Pyodide CPython 3.12 WASM',
      },
    });
  }
};
`;

let sharedWorker: Worker | null = null;
let sharedUrl: string | null = null;
let reqCounter = 0;

function getOrCreatePyWorker(): Worker {
  if (!sharedWorker) {
    const blob = new Blob([PYODIDE_WORKER_SOURCE], { type: 'application/javascript' });
    sharedUrl = URL.createObjectURL(blob);
    sharedWorker = new Worker(sharedUrl);
  }
  return sharedWorker;
}

function resetPyWorker(): void {
  if (sharedWorker) {
    sharedWorker.terminate();
    sharedWorker = null;
  }
  if (sharedUrl) {
    URL.revokeObjectURL(sharedUrl);
    sharedUrl = null;
  }
}

export function runPythonTests(
  code: string,
  tests: LabTestCase[],
  onStatus?: (msg: string) => void,
  timeoutMs = 15000
): Promise<RunExecutionResult> {
  return new Promise((resolve) => {
    const worker = getOrCreatePyWorker();
    const id = ++reqCounter;

    const timer = window.setTimeout(() => {
      resetPyWorker();
      resolve({
        passedAll: false,
        totalPassed: 0,
        totalTests: tests.length,
        results: tests.map((t) => ({
          name: t.name,
          passed: false,
          error: `Time Limit Exceeded (${timeoutMs}ms) — Python WASM worker safely terminated.`,
          durationMs: timeoutMs,
        })),
        stdout: '',
        stderr: `Execution timed out after ${timeoutMs}ms (infinite loop protection).`,
        runtimeMs: timeoutMs,
        engineLabel: 'Pyodide CPython 3.12 WASM',
      });
    }, timeoutMs);

    const handleMsg = (ev: MessageEvent) => {
      const data = ev.data;
      if (data.type === 'status') {
        onStatus?.(data.message);
        return;
      }
      if (data.type === 'result' && data.id === id) {
        window.clearTimeout(timer);
        worker.removeEventListener('message', handleMsg);
        resolve(data.payload as RunExecutionResult);
      }
    };

    worker.addEventListener('message', handleMsg);
    worker.postMessage({ id, code, tests });
  });
}
