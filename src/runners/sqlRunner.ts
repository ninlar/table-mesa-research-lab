import type { LabTestCase, RunExecutionResult, SqlTablePreview, TestCaseResult } from './types';

interface SqlJsQueryResult {
  columns: string[];
  values: (number | string | Uint8Array | null)[][];
}

interface SqlJsDatabase {
  run(sql: string): SqlJsDatabase;
  exec(sql: string): SqlJsQueryResult[];
  close(): void;
}

interface SqlJsStatic {
  Database: new () => SqlJsDatabase;
}

declare global {
  interface Window {
    initSqlJs?: (config?: { locateFile?: (file: string) => string }) => Promise<SqlJsStatic>;
  }
}

let sqlPromise: Promise<SqlJsStatic> | null = null;

function loadSqlJsScript(): Promise<void> {
  if (typeof window.initSqlJs === 'function') return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-tmr-sqljs="1"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Failed to load /sql-wasm.js')), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = '/sql-wasm.js';
    script.async = true;
    script.dataset.tmrSqljs = '1';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load /sql-wasm.js'));
    document.head.appendChild(script);
  });
}

async function getSqlEngine(): Promise<SqlJsStatic> {
  if (!sqlPromise) {
    sqlPromise = (async () => {
      await loadSqlJsScript();
      if (typeof window.initSqlJs !== 'function') {
        throw new Error('window.initSqlJs not available after loading /sql-wasm.js');
      }
      return window.initSqlJs({
        locateFile: () => '/sql-wasm.wasm',
      });
    })();
  }
  return sqlPromise;
}

function normalizeRows(rows: (string | number | null | Uint8Array)[][], orderMatters: boolean): string {
  const plain = rows.map((r) =>
    r.map((v) => (v instanceof Uint8Array ? Array.from(v).join(',') : v))
  );
  if (!orderMatters) {
    plain.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
  }
  return JSON.stringify(plain);
}

export async function runSqlTests(
  userSql: string,
  setupSql: string,
  tests: LabTestCase[]
): Promise<RunExecutionResult> {
  const tStart = performance.now();
  const results: TestCaseResult[] = [];
  let sqlPreview: SqlTablePreview | undefined;
  let stdout = '';
  let stderr: string | undefined;

  try {
    const SQL = await getSqlEngine();
    const db = new SQL.Database();
    try {
      db.run(setupSql);

      const trimmed = userSql.trim().replace(/;+\s*$/, '');
      if (/^SELECT\b/i.test(trimmed) || /^WITH\b/i.test(trimmed)) {
        try {
          const plan = db.exec(`EXPLAIN QUERY PLAN ${trimmed}`);
          if (plan[0]?.values) {
            stdout =
              'EXPLAIN QUERY PLAN:\n' +
              plan[0].values
                .map((row: (string | number | Uint8Array | null)[]) => `  -> ${row[row.length - 1]}`)
                .join('\n');
          }
        } catch {
          // Ignore EXPLAIN errors; main query error will be reported below
        }
      }

      const t0 = performance.now();
      const execRes = db.exec(userSql);
      const queryMs = Math.round((performance.now() - t0) * 100) / 100;

      const lastResult = execRes[execRes.length - 1];
      const actualRows = lastResult ? (lastResult.values as (string | number | null)[][]) : [];
      if (lastResult) {
        sqlPreview = {
          columns: lastResult.columns,
          rows: actualRows.slice(0, 50),
        };
      }

      for (const tc of tests) {
        const expectedRows = tc.expected as (string | number | null)[][];
        const orderMatters = tc.sqlOrderMatters !== false;
        const normActual = normalizeRows(actualRows, orderMatters);
        const normExpected = normalizeRows(expectedRows, orderMatters);
        const passed = normActual === normExpected;
        results.push({
          name: tc.name,
          passed,
          expected: normExpected,
          actual: normActual,
          durationMs: queryMs,
        });
      }
    } finally {
      db.close();
    }
  } catch (err) {
    stderr = err instanceof Error ? err.message : String(err);
  }

  const totalPassed = results.filter((r) => r.passed).length;
  return {
    passedAll: !stderr && results.length > 0 && totalPassed === results.length,
    totalPassed,
    totalTests: results.length,
    results,
    stdout,
    stderr,
    runtimeMs: Math.round((performance.now() - tStart) * 100) / 100,
    engineLabel: 'SQLite WebAssembly',
    sqlPreview,
  };
}
