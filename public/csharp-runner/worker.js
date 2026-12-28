import { dotnet } from './_framework/dotnet.js';

const REFERENCE_ASSEMBLIES = [
  'System.Private.CoreLib.dll',
  'System.Runtime.dll',
  'System.Collections.dll',
  'System.Collections.Concurrent.dll',
  'System.Collections.Immutable.dll',
  'System.Console.dll',
  'System.Linq.dll',
  'System.Linq.Expressions.dll',
  'System.Text.Json.dll',
  'System.Text.RegularExpressions.dll',
  'System.Memory.dll',
  'System.ObjectModel.dll',
  'System.Runtime.Numerics.dll',
  'System.Diagnostics.StackTrace.dll',
  'System.ComponentModel.Primitives.dll',
  'System.dll',
  'netstandard.dll',
];

let runnerApi = null;
let initPromise = null;

async function ensureInitialized() {
  if (runnerApi) return runnerApi;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    self.postMessage({
      type: 'status',
      message: 'Booting .NET 8 WebAssembly runtime (first run only, cached afterward)...',
    });

    const { getAssemblyExports, getConfig } = await dotnet
      .withConfigSrc('/csharp-runner/_framework/blazor.boot.json')
      .create();

    const config = getConfig();
    const exports = await getAssemblyExports(config.mainAssemblyName);
    const api = exports.TableMesa.CSharpRunner.CSharpLabRunner;

    self.postMessage({
      type: 'status',
      message: 'Loading Roslyn C# 12 compiler & BCL metadata...',
    });

    const buffers = await Promise.all(
      REFERENCE_ASSEMBLIES.map(async (name) => {
        const res = await fetch(`/csharp-runner/_framework/${name}`);
        if (!res.ok) {
          throw new Error(`Failed to fetch reference assembly ${name} (HTTP ${res.status})`);
        }
        return new Uint8Array(await res.arrayBuffer());
      })
    );

    for (const bytes of buffers) {
      api.AddReferenceAssembly(bytes);
    }

    runnerApi = api;
    return api;
  })();

  try {
    return await initPromise;
  } catch (err) {
    initPromise = null;
    throw err;
  }
}

self.onmessage = async (event) => {
  const { id, code, tests } = event.data;
  try {
    const api = await ensureInitialized();
    self.postMessage({
      type: 'status',
      message: 'Compiling C# with Roslyn & running test suite...',
    });

    const payload = JSON.stringify(
      tests.map((t) => ({
        name: t.name,
        csCheck: t.csCheck ?? '',
        expectedJson: JSON.stringify(t.expected),
      }))
    );

    const rawJson = api.CompileAndRun(code, payload);
    const result = JSON.parse(rawJson);
    self.postMessage({ type: 'result', id, result });
  } catch (err) {
    self.postMessage({
      type: 'result',
      id,
      result: {
        passedAll: false,
        totalPassed: 0,
        totalTests: tests.length,
        results: tests.map((t) => ({
          name: t.name,
          passed: false,
          expected: JSON.stringify(t.expected),
          error: String(err?.message || err),
          durationMs: 0,
        })),
        stdout: '',
        stderr: `C# WebAssembly Runner Error: ${String(err?.message || err)}`,
        runtimeMs: 0,
        engineLabel: 'C# 12 / .NET 8 Roslyn WASM',
      },
    });
  }
};
