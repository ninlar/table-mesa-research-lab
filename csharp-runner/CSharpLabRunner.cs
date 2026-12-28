using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Runtime.InteropServices.JavaScript;
using System.Runtime.Loader;
using System.Runtime.Versioning;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;

namespace TableMesa.CSharpRunner;

[SupportedOSPlatform("browser")]
public static partial class CSharpLabRunner
{
    private static readonly List<MetadataReference> References = new();

    private static readonly JsonSerializerOptions JsonOpts = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
    };

    [JSExport]
    internal static int AddReferenceAssembly(byte[] peBytes)
    {
        References.Add(MetadataReference.CreateFromImage(peBytes));
        return References.Count;
    }

    [JSExport]
    internal static string CompileAndRun(string userCode, string testsJson)
    {
        var totalWatch = Stopwatch.StartNew();

        List<IncomingTest>? tests;
        try
        {
            tests = JsonSerializer.Deserialize<List<IncomingTest>>(testsJson, JsonOpts);
        }
        catch (Exception ex)
        {
            return SerializeError($"Invalid test suite payload: {ex.Message}", totalWatch.Elapsed.TotalMilliseconds);
        }

        if (tests is null || tests.Count == 0)
        {
            return SerializeError("No C# test cases configured for this lab.", totalWatch.Elapsed.TotalMilliseconds);
        }

        try
        {
            // SyntaxTree 1: User's exact C# file (line numbers match Monaco 1:1!)
            var parseOptions = CSharpParseOptions.Default.WithLanguageVersion(LanguageVersion.Latest);
            var userTree = CSharpSyntaxTree.ParseText(userCode ?? string.Empty, parseOptions, path: "Solution.cs");

            // SyntaxTree 2: Generated test harness calling each test expression
            var harnessSource = BuildHarnessSource(tests);
            var harnessTree = CSharpSyntaxTree.ParseText(harnessSource, parseOptions, path: "Harness.cs");

            var compilation = CSharpCompilation.Create(
                assemblyName: "TableMesaUserLab_" + Guid.NewGuid().ToString("N")[..8],
                syntaxTrees: new[] { userTree, harnessTree },
                references: References,
                options: new CSharpCompilationOptions(
                    OutputKind.DynamicallyLinkedLibrary,
                    optimizationLevel: OptimizationLevel.Release,
                    nullableContextOptions: NullableContextOptions.Disable,
                    concurrentBuild: false
                )
            );

            using var peStream = new MemoryStream();
            var emitResult = compilation.Emit(peStream);

            if (!emitResult.Success)
            {
                var diagSb = new StringBuilder();
                diagSb.AppendLine("C# Compilation Error (Roslyn):");
                foreach (var diag in emitResult.Diagnostics.Where(d => d.Severity == DiagnosticSeverity.Error).Take(12))
                {
                    var span = diag.Location.GetLineSpan();
                    if (span.Path == "Solution.cs")
                    {
                        var line = span.StartLinePosition.Line + 1;
                        var col = span.StartLinePosition.Character + 1;
                        diagSb.AppendLine($"  Line {line}, Col {col}: {diag.Id}: {diag.GetMessage()}");
                    }
                    else
                    {
                        diagSb.AppendLine($"  {diag.Id}: {diag.GetMessage()}");
                    }
                }

                var failResults = tests.Select(t => new TestCaseOutcome(
                    Name: t.Name,
                    Passed: false,
                    Expected: FormatExpected(t.ExpectedJson),
                    Actual: null,
                    Error: "Compilation failed (see Roslyn diagnostics above)",
                    DurationMs: 0
                )).ToList();

                totalWatch.Stop();
                return JsonSerializer.Serialize(new RunnerOutcome(
                    PassedAll: false,
                    TotalPassed: 0,
                    TotalTests: tests.Count,
                    Results: failResults,
                    Stdout: string.Empty,
                    Stderr: diagSb.ToString().TrimEnd(),
                    RuntimeMs: Math.Round(totalWatch.Elapsed.TotalMilliseconds, 1),
                    EngineLabel: "C# 12 / .NET 8 Roslyn WASM"
                ), JsonOpts);
            }

            peStream.Position = 0;

            var alc = new CollectibleLabContext();
            var stdoutWriter = new StringWriter();
            var originalOut = Console.Out;
            var originalErr = Console.Error;
            var stderrWriter = new StringWriter();

            try
            {
                Console.SetOut(stdoutWriter);
                Console.SetError(stderrWriter);

                var asm = alc.LoadFromStream(peStream);
                var harnessType = asm.GetType("__TableMesaHarness");
                var runMethod = harnessType?.GetMethod("RunAll", BindingFlags.Public | BindingFlags.Static);
                if (runMethod is null)
                {
                    return SerializeError("Internal error: generated harness entry point not found.", totalWatch.Elapsed.TotalMilliseconds);
                }

                var rawOutcomesJson = (string?)runMethod.Invoke(null, null) ?? "[]";
                var rawOutcomes = JsonSerializer.Deserialize<List<RawHarnessCase>>(rawOutcomesJson, JsonOpts) ?? new();

                var finalResults = new List<TestCaseOutcome>(tests.Count);
                for (var i = 0; i < tests.Count; i++)
                {
                    var expectedStr = FormatExpected(tests[i].ExpectedJson);
                    var raw = i < rawOutcomes.Count ? rawOutcomes[i] : null;
                    if (raw is null)
                    {
                        finalResults.Add(new TestCaseOutcome(tests[i].Name, false, expectedStr, null, "Test did not run", 0));
                        continue;
                    }

                    if (!string.IsNullOrEmpty(raw.Error))
                    {
                        finalResults.Add(new TestCaseOutcome(tests[i].Name, false, expectedStr, null, raw.Error, Math.Round(raw.DurationMs, 2)));
                        continue;
                    }

                    var passed = JsonEquivalence(raw.ActualJson, tests[i].ExpectedJson);
                    finalResults.Add(new TestCaseOutcome(
                        Name: tests[i].Name,
                        Passed: passed,
                        Expected: expectedStr,
                        Actual: FormatExpected(raw.ActualJson),
                        Error: null,
                        DurationMs: Math.Round(raw.DurationMs, 2)
                    ));
                }

                totalWatch.Stop();
                var totalPassed = finalResults.Count(r => r.Passed);
                var errText = stderrWriter.ToString().Trim();

                return JsonSerializer.Serialize(new RunnerOutcome(
                    PassedAll: totalPassed == tests.Count,
                    TotalPassed: totalPassed,
                    TotalTests: tests.Count,
                    Results: finalResults,
                    Stdout: stdoutWriter.ToString().TrimEnd(),
                    Stderr: string.IsNullOrEmpty(errText) ? null : errText,
                    RuntimeMs: Math.Round(totalWatch.Elapsed.TotalMilliseconds, 1),
                    EngineLabel: "C# 12 / .NET 8 Roslyn WASM"
                ), JsonOpts);
            }
            finally
            {
                Console.SetOut(originalOut);
                Console.SetError(originalErr);
                alc.Unload();
            }
        }
        catch (Exception ex)
        {
            var inner = ex.InnerException ?? ex;
            return SerializeError($"{inner.GetType().Name}: {inner.Message}", totalWatch.Elapsed.TotalMilliseconds);
        }
    }

    private static string BuildHarnessSource(List<IncomingTest> tests)
    {
        var sb = new StringBuilder();
        sb.AppendLine("using System;");
        sb.AppendLine("using System.Collections.Generic;");
        sb.AppendLine("using System.Diagnostics;");
        sb.AppendLine("using System.Linq;");
        sb.AppendLine("using System.Text.Json;");
        sb.AppendLine();
        sb.AppendLine("public static class __TableMesaHarness");
        sb.AppendLine("{");
        sb.AppendLine("    private sealed class CaseResult");
        sb.AppendLine("    {");
        sb.AppendLine("        public string? actualJson { get; set; }");
        sb.AppendLine("        public string? error { get; set; }");
        sb.AppendLine("        public double durationMs { get; set; }");
        sb.AppendLine("    }");
        sb.AppendLine();
        sb.AppendLine("    public static string RunAll()");
        sb.AppendLine("    {");
        sb.AppendLine("        var list = new List<CaseResult>();");

        for (var i = 0; i < tests.Count; i++)
        {
            var expr = string.IsNullOrWhiteSpace(tests[i].CsCheck) ? "null" : tests[i].CsCheck;
            sb.AppendLine("        {");
            sb.AppendLine("            var sw = Stopwatch.StartNew();");
            sb.AppendLine("            try");
            sb.AppendLine("            {");
            sb.AppendLine($"                object? val = ({expr});");
            sb.AppendLine("                sw.Stop();");
            sb.AppendLine("                list.Add(new CaseResult { actualJson = JsonSerializer.Serialize(val), durationMs = sw.Elapsed.TotalMilliseconds });");
            sb.AppendLine("            }");
            sb.AppendLine("            catch (Exception ex)");
            sb.AppendLine("            {");
            sb.AppendLine("                sw.Stop();");
            sb.AppendLine("                var inner = ex.InnerException ?? ex;");
            sb.AppendLine("                list.Add(new CaseResult { error = $\"{inner.GetType().Name}: {inner.Message}\", durationMs = sw.Elapsed.TotalMilliseconds });");
            sb.AppendLine("            }");
            sb.AppendLine("        }");
        }

        sb.AppendLine("        return JsonSerializer.Serialize(list);");
        sb.AppendLine("    }");
        sb.AppendLine("}");
        return sb.ToString();
    }

    private static bool JsonEquivalence(string? actualJson, string? expectedJson)
    {
        if (actualJson is null && expectedJson is null) return true;
        if (actualJson is null || expectedJson is null) return false;
        try
        {
            var a = JsonNode.Parse(actualJson);
            var b = JsonNode.Parse(expectedJson);
            return NodesEqual(a, b);
        }
        catch
        {
            return string.Equals(actualJson.Trim(), expectedJson.Trim(), StringComparison.Ordinal);
        }
    }

    private static bool NodesEqual(JsonNode? a, JsonNode? b)
    {
        if (a is null && b is null) return true;
        if (a is null || b is null) return false;

        if (a is JsonArray arrA && b is JsonArray arrB)
        {
            if (arrA.Count != arrB.Count) return false;
            for (var i = 0; i < arrA.Count; i++)
            {
                if (!NodesEqual(arrA[i], arrB[i])) return false;
            }
            return true;
        }

        if (a is JsonObject objA && b is JsonObject objB)
        {
            if (objA.Count != objB.Count) return false;
            foreach (var kv in objA)
            {
                if (!objB.TryGetPropertyValue(kv.Key, out var other) || !NodesEqual(kv.Value, other))
                    return false;
            }
            return true;
        }

        if (a is JsonValue valA && b is JsonValue valB)
        {
            if (valA.TryGetValue<double>(out var da) && valB.TryGetValue<double>(out var db))
            {
                return Math.Abs(da - db) < 1e-6;
            }
            return JsonNode.DeepEquals(a, b);
        }

        return JsonNode.DeepEquals(a, b);
    }

    private static string FormatExpected(string? json)
    {
        if (string.IsNullOrEmpty(json)) return "null";
        return json;
    }

    private static string SerializeError(string message, double runtimeMs)
    {
        return JsonSerializer.Serialize(new RunnerOutcome(
            PassedAll: false,
            TotalPassed: 0,
            TotalTests: 0,
            Results: new List<TestCaseOutcome>(),
            Stdout: string.Empty,
            Stderr: message,
            RuntimeMs: Math.Round(runtimeMs, 1),
            EngineLabel: "C# 12 / .NET 8 Roslyn WASM"
        ), JsonOpts);
    }

    private sealed class CollectibleLabContext : AssemblyLoadContext
    {
        public CollectibleLabContext() : base(isCollectible: true) { }
        protected override Assembly? Load(AssemblyName assemblyName) => null;
    }

    private sealed record IncomingTest(string Name, string? CsCheck, string ExpectedJson);
    private sealed record RawHarnessCase(string? ActualJson, string? Error, double DurationMs);
    private sealed record TestCaseOutcome(string Name, bool Passed, string? Expected, string? Actual, string? Error, double DurationMs);
    private sealed record RunnerOutcome(
        bool PassedAll,
        int TotalPassed,
        int TotalTests,
        List<TestCaseOutcome> Results,
        string Stdout,
        string? Stderr,
        double RuntimeMs,
        string EngineLabel
    );
}
