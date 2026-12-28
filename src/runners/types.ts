export type LanguageId = 'python' | 'javascript' | 'csharp' | 'java' | 'sql';

export interface TestCaseResult {
  name: string;
  passed: boolean;
  expected?: string;
  actual?: string;
  error?: string;
  durationMs: number;
}

export interface SqlTablePreview {
  columns: string[];
  rows: (string | number | null)[][];
}

export interface RunExecutionResult {
  passedAll: boolean;
  totalPassed: number;
  totalTests: number;
  results: TestCaseResult[];
  stdout: string;
  stderr?: string;
  runtimeMs: number;
  engineLabel: string;
  sqlPreview?: SqlTablePreview;
}

export interface LabTestCase {
  name: string;
  /** Expression evaluated after user code runs in JS, Python, C#, or Java */
  jsCheck?: string;
  pyCheck?: string;
  csCheck?: string;
  javaCheck?: string;
  /** Expected JSON-serializable result for JS/Python/C#, or expected rows for SQL */
  expected: unknown;
  /** Optional SQL setup override or query assertion */
  sqlOrderMatters?: boolean;
}
