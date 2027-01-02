import type { LabProblem } from './problems';

/**
 * Original Table Mesa Research engineering labs focusing on core array patterns:
 * - Variable Sliding Window
 * - Converging Two Pointers
 * - Fast/Slow In-Place Array Compaction
 * - Difference Array + Prefix Sum
 * - Monotonic Decreasing Stack
 * - Binary Search on Answer Space
 */
export const ARRAY_PATTERN_LABS: LabProblem[] = [
  {
    id: 'arr-sliding-rate-limiter',
    episode: 'Ep. 4',
    youtubeVideoId: 'X2RocSNcOeY',
    track: 'DSA',
    sectorCode: 'SECTOR 01 // SLIDING WINDOW',
    title: 'API Burst Window: Max Requests in T ms',
    difficulty: 'Easy',
    xp: 120,
    summary:
      'Find the peak number of API requests arriving inside any inclusive millisecond window using a variable Sliding Window.',
    description: [
      'Your edge gateway logs incoming request arrival times in a **sorted** integer array `timestamps` (milliseconds since epoch) and enforces a rolling rate-limit window of `window_ms` milliseconds.',
      'Implement `max_requests_in_window(timestamps, window_ms)` returning the maximum number of requests that fall inside ANY inclusive window `[t, t + window_ms]` (meaning `timestamps[right] - timestamps[left] <= window_ms`).',
      'Return `0` if `timestamps` is empty. Aim for `O(N)` time and `O(1)` extra space!',
    ],
    examples: [
      'Input:  timestamps = [100, 250, 400, 950, 1150, 1200], window_ms = 1000\nOutput: 5  (Window [250..1200] spans 950 ms and holds 5 requests)',
      'Input:  timestamps = [10, 10, 10, 50], window_ms = 0\nOutput: 3  (Three simultaneous requests at t = 10)',
    ],
    radarHints: [
      'Sorted sequence + "maximum elements within a span `<= W`" is a textbook Variable Sliding Window signal.',
      'Advance `right` from `0` to `n - 1`; whenever `timestamps[right] - timestamps[left] > window_ms`, increment `left` until valid again.',
      'Because `left` and `right` each move forward at most `N` times, total runtime is strictly `O(N)`!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def max_requests_in_window(timestamps: list[int], window_ms: int) -> int:
    # Expand right pointer and shrink left pointer in O(N)
    pass
`,
      javascript: `function maxRequestsInWindow(timestamps, windowMs) {
  // Expand right pointer and shrink left pointer in O(N)
  return 0;
}
`,
      csharp: `using System;

public class Solution
{
    public int MaxRequestsInWindow(int[] timestamps, int windowMs)
    {
        // Expand right pointer and shrink left pointer in O(N)
        return 0;
    }
}
`,
      java: `public class Solution {
    public int maxRequestsInWindow(int[] timestamps, int windowMs) {
        // Expand right pointer and shrink left pointer in O(N)
        return 0;
    }
}
`,
    },
    solutionCode: {
      python: `def max_requests_in_window(timestamps: list[int], window_ms: int) -> int:
    left = 0
    best = 0
    for right, ts in enumerate(timestamps):
        while ts - timestamps[left] > window_ms:
            left += 1
        best = max(best, right - left + 1)
    return best
`,
      javascript: `function maxRequestsInWindow(timestamps, windowMs) {
  let left = 0, best = 0;
  for (let right = 0; right < timestamps.length; right++) {
    while (timestamps[right] - timestamps[left] > windowMs) {
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
`,
      csharp: `using System;

public class Solution
{
    public int MaxRequestsInWindow(int[] timestamps, int windowMs)
    {
        int left = 0, best = 0;
        for (int right = 0; right < timestamps.Length; right++)
        {
            while (timestamps[right] - timestamps[left] > windowMs)
                left++;
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
`,
      java: `public class Solution {
    public int maxRequestsInWindow(int[] timestamps, int windowMs) {
        int left = 0, best = 0;
        for (int right = 0; right < timestamps.length; right++) {
            while (timestamps[right] - timestamps[left] > windowMs) {
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
`,
    },
    tests: [
      {
        name: 'Peak burst spans indices 1..5 within 1000 ms',
        pyCheck: `max_requests_in_window([100, 250, 400, 950, 1150, 1200], 1000)`,
        jsCheck: `maxRequestsInWindow([100, 250, 400, 950, 1150, 1200], 1000)`,
        csCheck: `new Solution().MaxRequestsInWindow(new[] { 100, 250, 400, 950, 1150, 1200 }, 1000)`,
        javaCheck: `new Solution().maxRequestsInWindow(new int[]{100, 250, 400, 950, 1150, 1200}, 1000)`,
        expected: 5,
      },
      {
        name: 'Inclusive boundary checks (exact window_ms difference)',
        pyCheck: `max_requests_in_window([0, 500, 1000, 1001, 2000], 1000)`,
        jsCheck: `maxRequestsInWindow([0, 500, 1000, 1001, 2000], 1000)`,
        csCheck: `new Solution().MaxRequestsInWindow(new[] { 0, 500, 1000, 1001, 2000 }, 1000)`,
        javaCheck: `new Solution().maxRequestsInWindow(new int[]{0, 500, 1000, 1001, 2000}, 1000)`,
        expected: 3,
      },
      {
        name: 'Simultaneous millisecond spike with window_ms = 0',
        pyCheck: `max_requests_in_window([10, 10, 10, 50], 0)`,
        jsCheck: `maxRequestsInWindow([10, 10, 10, 50], 0)`,
        csCheck: `new Solution().MaxRequestsInWindow(new[] { 10, 10, 10, 50 }, 0)`,
        javaCheck: `new Solution().maxRequestsInWindow(new int[]{10, 10, 10, 50}, 0)`,
        expected: 3,
      },
      {
        name: 'Empty traffic log returns 0',
        pyCheck: `max_requests_in_window([], 500)`,
        jsCheck: `maxRequestsInWindow([], 500)`,
        csCheck: `new Solution().MaxRequestsInWindow(Array.Empty<int>(), 500)`,
        javaCheck: `new Solution().maxRequestsInWindow(new int[]{}, 500)`,
        expected: 0,
      },
    ],
  },

  {
    id: 'arr-two-ptr-bandwidth',
    episode: 'Ep. 8',
    youtubeVideoId: 'k07WWtLoU1A',
    track: 'DSA',
    sectorCode: 'SECTOR 01 // TWO POINTERS',
    title: 'CDN Mirror Pair: Closest Bandwidth Match',
    difficulty: 'Easy',
    xp: 120,
    summary:
      'Pick two distinct edge servers from a sorted capacity array whose combined throughput comes closest to target without exceeding it.',
    description: [
      'You are provisioning a failover CDN mirror pair from a **sorted** list of available server bandwidth capacities `capacities` (in Gbps) and a `target` aggregate throughput budget.',
      'Find two **distinct** servers whose combined capacity `capacities[i] + capacities[j]` is as large as possible while staying `<= target`.',
      'Return `[capacities[i], capacities[j]]` in ascending order, or `[-1, -1]` if every pair exceeds `target` (or fewer than 2 servers exist).',
    ],
    examples: [
      'Input:  capacities = [10, 20, 35, 50, 75, 90], target = 100\nOutput: [10, 90]  (Exact budget match: 10 + 90 = 100)',
      'Input:  capacities = [12, 24, 38, 60, 85], target = 80\nOutput: [12, 60]  (Best sum <= 80 is 72)',
    ],
    radarHints: [
      'Sorted array + "pair of elements meeting a sum constraint" = Converging Two Pointers (`lo = 0`, `hi = n - 1`).',
      'If `capacities[lo] + capacities[hi] <= target`, record it if it beats `bestSum`, then move `lo++` to try a larger sum.',
      'If the sum exceeds `target`, move `hi--` to bring the sum down — `O(N)` time and `O(1)` space!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def closest_bandwidth_pair(capacities: list[int], target: int) -> list[int]:
    # Use converging two pointers (lo, hi) in O(N) time
    pass
`,
      javascript: `function closestBandwidthPair(capacities, target) {
  // Use converging two pointers (lo, hi) in O(N) time
  return [-1, -1];
}
`,
      csharp: `public class Solution
{
    public int[] ClosestBandwidthPair(int[] capacities, int target)
    {
        // Use converging two pointers (lo, hi) in O(N) time
        return new[] { -1, -1 };
    }
}
`,
      java: `public class Solution {
    public int[] closestBandwidthPair(int[] capacities, int target) {
        // Use converging two pointers (lo, hi) in O(N) time
        return new int[]{-1, -1};
    }
}
`,
    },
    solutionCode: {
      python: `def closest_bandwidth_pair(capacities: list[int], target: int) -> list[int]:
    lo, hi = 0, len(capacities) - 1
    best_sum = -1
    best_pair = [-1, -1]
    while lo < hi:
        total = capacities[lo] + capacities[hi]
        if total <= target:
            if total > best_sum:
                best_sum = total
                best_pair = [capacities[lo], capacities[hi]]
            lo += 1
        else:
            hi -= 1
    return best_pair
`,
      javascript: `function closestBandwidthPair(capacities, target) {
  let lo = 0, hi = capacities.length - 1;
  let bestSum = -1;
  let bestPair = [-1, -1];
  while (lo < hi) {
    const total = capacities[lo] + capacities[hi];
    if (total <= target) {
      if (total > bestSum) {
        bestSum = total;
        bestPair = [capacities[lo], capacities[hi]];
      }
      lo++;
    } else {
      hi--;
    }
  }
  return bestPair;
}
`,
      csharp: `public class Solution
{
    public int[] ClosestBandwidthPair(int[] capacities, int target)
    {
        int lo = 0, hi = capacities.Length - 1;
        int bestSum = -1;
        int[] bestPair = { -1, -1 };

        while (lo < hi)
        {
            int total = capacities[lo] + capacities[hi];
            if (total <= target)
            {
                if (total > bestSum)
                {
                    bestSum = total;
                    bestPair = new[] { capacities[lo], capacities[hi] };
                }
                lo++;
            }
            else
            {
                hi--;
            }
        }
        return bestPair;
    }
}
`,
      java: `public class Solution {
    public int[] closestBandwidthPair(int[] capacities, int target) {
        int lo = 0, hi = capacities.length - 1;
        int bestSum = -1;
        int[] bestPair = new int[]{-1, -1};

        while (lo < hi) {
            int total = capacities[lo] + capacities[hi];
            if (total <= target) {
                if (total > bestSum) {
                    bestSum = total;
                    bestPair = new int[]{capacities[lo], capacities[hi]};
                }
                lo++;
            } else {
                hi--;
            }
        }
        return bestPair;
    }
}
`,
    },
    tests: [
      {
        name: 'Finds exact target match at endpoints',
        pyCheck: `closest_bandwidth_pair([10, 20, 35, 50, 75, 90], 100)`,
        jsCheck: `closestBandwidthPair([10, 20, 35, 50, 75, 90], 100)`,
        csCheck: `new Solution().ClosestBandwidthPair(new[] { 10, 20, 35, 50, 75, 90 }, 100)`,
        javaCheck: `new Solution().closestBandwidthPair(new int[]{10, 20, 35, 50, 75, 90}, 100)`,
        expected: [10, 90],
      },
      {
        name: 'Finds closest pair under budget when exact match does not exist',
        pyCheck: `closest_bandwidth_pair([12, 24, 38, 60, 85], 80)`,
        jsCheck: `closestBandwidthPair([12, 24, 38, 60, 85], 80)`,
        csCheck: `new Solution().ClosestBandwidthPair(new[] { 12, 24, 38, 60, 85 }, 80)`,
        javaCheck: `new Solution().closestBandwidthPair(new int[]{12, 24, 38, 60, 85}, 80)`,
        expected: [12, 60],
      },
      {
        name: 'Returns [-1, -1] when all pairs exceed target',
        pyCheck: `closest_bandwidth_pair([40, 50, 60], 75)`,
        jsCheck: `closestBandwidthPair([40, 50, 60], 75)`,
        csCheck: `new Solution().ClosestBandwidthPair(new[] { 40, 50, 60 }, 75)`,
        javaCheck: `new Solution().closestBandwidthPair(new int[]{40, 50, 60}, 75)`,
        expected: [-1, -1],
      },
    ],
  },

  {
    id: 'arr-two-ptr-compact-log',
    episode: 'Ep. 29',
    youtubeVideoId: '2XuA7SIk0Rc',
    track: 'DSA',
    sectorCode: 'SECTOR 01 // ARRAYS',
    title: 'In-Place Telemetry Log Compaction',
    difficulty: 'Easy',
    xp: 110,
    summary:
      'Strip corrupt zero packets and collapse consecutive duplicate sensor readings in a single Fast/Slow pointer pass.',
    description: [
      'An embedded sensor writes integer readings into a flat buffer `readings`, where `0` marks a dropped/corrupt packet and consecutive identical non-zero values are redundant heartbeats.',
      'Implement `compact_telemetry(readings)` to remove all `0` values AND collapse consecutive duplicate non-zero values (including duplicates that become adjacent once `0`s are skipped!), preserving original order.',
      'Solve it in a single `O(N)` pass using a Fast/Slow read-write pointer pattern!',
    ],
    examples: [
      'Input:  readings = [0, 5, 5, 0, 5, 3, 3, 3, 5, 0]\nOutput: [5, 3, 5]  (Zeros dropped, adjacent 5s and 3s collapsed)',
      'Input:  readings = [-4, -4, 7, 0, 7, 9]\nOutput: [-4, 7, 9]',
    ],
    radarHints: [
      'Maintain a `write` index pointing to the end of the compacted prefix inside `readings` itself.',
      'Advance `read` across every element: skip if `val == 0`; otherwise write `val` at `readings[write++]` ONLY when `write == 0` or `readings[write - 1] != val`.',
      'Return the compacted prefix `readings[:write]` — zero hash sets needed!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def compact_telemetry(readings: list[int]) -> list[int]:
    # Compact in-place with a slow write pointer and return readings[:write]
    pass
`,
      javascript: `function compactTelemetry(readings) {
  // Compact in-place with a slow write pointer and return readings.slice(0, write)
  return [];
}
`,
      csharp: `using System;

public class Solution
{
    public int[] CompactTelemetry(int[] readings)
    {
        // Compact in-place with a slow write pointer and return readings[..write]
        return Array.Empty<int>();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int[] compactTelemetry(int[] readings) {
        // Compact in-place with a slow write pointer and return Arrays.copyOf(readings, write)
        return new int[0];
    }
}
`,
    },
    solutionCode: {
      python: `def compact_telemetry(readings: list[int]) -> list[int]:
    write = 0
    for val in readings:
        if val == 0:
            continue
        if write == 0 or readings[write - 1] != val:
            readings[write] = val
            write += 1
    return readings[:write]
`,
      javascript: `function compactTelemetry(readings) {
  let write = 0;
  for (let read = 0; read < readings.length; read++) {
    const val = readings[read];
    if (val === 0) continue;
    if (write === 0 || readings[write - 1] !== val) {
      readings[write++] = val;
    }
  }
  return readings.slice(0, write);
}
`,
      csharp: `using System;

public class Solution
{
    public int[] CompactTelemetry(int[] readings)
    {
        int write = 0;
        for (int read = 0; read < readings.Length; read++)
        {
            int val = readings[read];
            if (val == 0) continue;
            if (write == 0 || readings[write - 1] != val)
                readings[write++] = val;
        }
        return readings[..write];
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int[] compactTelemetry(int[] readings) {
        int write = 0;
        for (int read = 0; read < readings.length; read++) {
            int val = readings[read];
            if (val == 0) continue;
            if (write == 0 || readings[write - 1] != val) {
                readings[write++] = val;
            }
        }
        return Arrays.copyOf(readings, write);
    }
}
`,
    },
    tests: [
      {
        name: 'Removes zeros and collapses duplicates across dropped packets',
        pyCheck: `compact_telemetry([0, 5, 5, 0, 5, 3, 3, 3, 5, 0])`,
        jsCheck: `compactTelemetry([0, 5, 5, 0, 5, 3, 3, 3, 5, 0])`,
        csCheck: `new Solution().CompactTelemetry(new[] { 0, 5, 5, 0, 5, 3, 3, 3, 5, 0 })`,
        javaCheck: `new Solution().compactTelemetry(new int[]{0, 5, 5, 0, 5, 3, 3, 3, 5, 0})`,
        expected: [5, 3, 5],
      },
      {
        name: 'All-zero corrupt stream compacts to empty array',
        pyCheck: `compact_telemetry([0, 0, 0])`,
        jsCheck: `compactTelemetry([0, 0, 0])`,
        csCheck: `new Solution().CompactTelemetry(new[] { 0, 0, 0 })`,
        javaCheck: `new Solution().compactTelemetry(new int[]{0, 0, 0})`,
        expected: [],
      },
      {
        name: 'Preserves negative sensor values cleanly',
        pyCheck: `compact_telemetry([-4, -4, 7, 0, 7, 9])`,
        jsCheck: `compactTelemetry([-4, -4, 7, 0, 7, 9])`,
        csCheck: `new Solution().CompactTelemetry(new[] { -4, -4, 7, 0, 7, 9 })`,
        javaCheck: `new Solution().compactTelemetry(new int[]{-4, -4, 7, 0, 7, 9})`,
        expected: [-4, 7, 9],
      },
    ],
  },

  {
    id: 'arr-prefix-diff-fleet',
    episode: 'Ep. 29',
    youtubeVideoId: '2XuA7SIk0Rc',
    track: 'Systems',
    sectorCode: 'SECTOR 03 // DIFFERENCE ARRAY',
    title: 'Cluster Autoscaler: Peak Concurrent GPUs',
    difficulty: 'Medium',
    xp: 140,
    summary:
      'Compute peak concurrent GPU demand across scheduled cluster jobs in O(Jobs + Slots) using a Difference Array & Prefix Sum.',
    description: [
      'A training cluster schedules jobs across `num_slots` discrete time slots `0 .. num_slots - 1`. Each job is `[start_slot, end_slot, gpus]` requiring `gpus` GPUs for every slot from `start_slot` through `end_slot` **inclusive**.',
      'Instead of naively looping through every slot of every job (`O(Jobs * Slots)`), use a **Difference Array** (`diff[start] += gpus`, `diff[end + 1] -= gpus`) and a single prefix-sum sweep to return the **peak GPU count** required in any single slot!',
    ],
    examples: [
      'Input:  num_slots = 6, jobs = [[0, 2, 4], [1, 4, 3], [2, 3, 5]]\nOutput: 12  (At slot 2, all three jobs overlap: 4 + 3 + 5 = 12 GPUs)',
    ],
    radarHints: [
      'Many range-add updates `[L, R] += delta` followed by a final scan is the signature **Difference Array** radar pattern!',
      'Allocate `diff` of length `num_slots + 1` so `diff[end + 1] -= gpus` never goes out of bounds.',
      'Sweep `running += diff[i]` across `0 .. num_slots - 1` and track `max(peak, running)` in `O(Jobs + Slots)`.',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def peak_gpu_demand(num_slots: int, jobs: list[list[int]]) -> int:
    # Apply O(1) difference-array endpoints and sweep prefix sum
    pass
`,
      javascript: `function peakGpuDemand(numSlots, jobs) {
  // Apply O(1) difference-array endpoints and sweep prefix sum
  return 0;
}
`,
      csharp: `using System;

public class Solution
{
    public int PeakGpuDemand(int numSlots, int[][] jobs)
    {
        // Apply O(1) difference-array endpoints and sweep prefix sum
        return 0;
    }
}
`,
      java: `public class Solution {
    public int peakGpuDemand(int numSlots, int[][] jobs) {
        // Apply O(1) difference-array endpoints and sweep prefix sum
        return 0;
    }
}
`,
    },
    solutionCode: {
      python: `def peak_gpu_demand(num_slots: int, jobs: list[list[int]]) -> int:
    diff = [0] * (num_slots + 1)
    for start, end, gpus in jobs:
        diff[start] += gpus
        diff[end + 1] -= gpus
    running = 0
    peak = 0
    for i in range(num_slots):
        running += diff[i]
        if running > peak:
            peak = running
    return peak
`,
      javascript: `function peakGpuDemand(numSlots, jobs) {
  const diff = new Array(numSlots + 1).fill(0);
  for (const [start, end, gpus] of jobs) {
    diff[start] += gpus;
    diff[end + 1] -= gpus;
  }
  let running = 0, peak = 0;
  for (let i = 0; i < numSlots; i++) {
    running += diff[i];
    if (running > peak) peak = running;
  }
  return peak;
}
`,
      csharp: `using System;

public class Solution
{
    public int PeakGpuDemand(int numSlots, int[][] jobs)
    {
        var diff = new int[numSlots + 1];
        foreach (var job in jobs)
        {
            diff[job[0]] += job[2];
            diff[job[1] + 1] -= job[2];
        }
        int running = 0, peak = 0;
        for (int i = 0; i < numSlots; i++)
        {
            running += diff[i];
            if (running > peak) peak = running;
        }
        return peak;
    }
}
`,
      java: `public class Solution {
    public int peakGpuDemand(int numSlots, int[][] jobs) {
        int[] diff = new int[numSlots + 1];
        for (int[] job : jobs) {
            diff[job[0]] += job[2];
            diff[job[1] + 1] -= job[2];
        }
        int running = 0, peak = 0;
        for (int i = 0; i < numSlots; i++) {
            running += diff[i];
            if (running > peak) peak = running;
        }
        return peak;
    }
}
`,
    },
    tests: [
      {
        name: 'Three overlapping GPU training jobs peak at slot 2',
        pyCheck: `peak_gpu_demand(6, [[0, 2, 4], [1, 4, 3], [2, 3, 5]])`,
        jsCheck: `peakGpuDemand(6, [[0, 2, 4], [1, 4, 3], [2, 3, 5]])`,
        csCheck: `new Solution().PeakGpuDemand(6, new[] { new[] { 0, 2, 4 }, new[] { 1, 4, 3 }, new[] { 2, 3, 5 } })`,
        javaCheck: `new Solution().peakGpuDemand(6, new int[][]{{0, 2, 4}, {1, 4, 3}, {2, 3, 5}})`,
        expected: 12,
      },
      {
        name: 'Back-to-back non-overlapping windows do not double count',
        pyCheck: `peak_gpu_demand(5, [[0, 1, 2], [2, 4, 6]])`,
        jsCheck: `peakGpuDemand(5, [[0, 1, 2], [2, 4, 6]])`,
        csCheck: `new Solution().PeakGpuDemand(5, new[] { new[] { 0, 1, 2 }, new[] { 2, 4, 6 } })`,
        javaCheck: `new Solution().peakGpuDemand(5, new int[][]{{0, 1, 2}, {2, 4, 6}})`,
        expected: 6,
      },
      {
        name: 'Empty cluster schedule returns 0',
        pyCheck: `peak_gpu_demand(4, [])`,
        jsCheck: `peakGpuDemand(4, [])`,
        csCheck: `new Solution().PeakGpuDemand(4, Array.Empty<int[]>())`,
        javaCheck: `new Solution().peakGpuDemand(4, new int[][]{})`,
        expected: 0,
      },
    ],
  },

  {
    id: 'arr-mono-stack-latency',
    episode: 'Ep. 42',
    youtubeVideoId: 'axlM0XScTF4',
    track: 'Systems',
    sectorCode: 'SECTOR 03 // MONOTONIC STACK',
    title: 'Latency Spike Radar: Hours Until Worse p99',
    difficulty: 'Medium',
    xp: 140,
    summary:
      'Compute how many hours later a strictly higher p99 latency spike hits for every hour in O(N) using a Monotonic Decreasing Stack.',
    description: [
      'Given an array `latencies` of hourly p99 API latencies (in ms), return an array `wait` of the same length where `wait[i]` is the number of hours after hour `i` until a **strictly higher** latency occurs.',
      'If no future hour has a strictly higher latency than `latencies[i]`, set `wait[i] = 0`.',
      'Solve this in `O(N)` time using a Monotonic Stack storing unresolved hour indices!',
    ],
    examples: [
      'Input:  latencies = [40, 42, 39, 38, 55, 50]\nOutput: [1, 3, 2, 1, 0, 0]',
      'Input:  latencies = [90, 80, 70, 60]\nOutput: [0, 0, 0, 0]',
    ],
    radarHints: [
      '"Next strictly greater element to the right" is the #1 Monotonic Decreasing Stack trigger.',
      'Store **indices** (not just values!) on the stack so you can compute `i - prev_idx` the instant a larger spike arrives.',
      'Each index is pushed once and popped at most once — guaranteeing strict `O(N)` runtime!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def hours_until_spike(latencies: list[int]) -> list[int]:
    # Use a monotonic decreasing stack of indices for O(N) time
    pass
`,
      javascript: `function hoursUntilSpike(latencies) {
  // Use a monotonic decreasing stack of indices for O(N) time
  return [];
}
`,
      csharp: `using System.Collections.Generic;

public class Solution
{
    public int[] HoursUntilSpike(int[] latencies)
    {
        // Use a monotonic decreasing stack of indices for O(N) time
        return new int[latencies.Length];
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int[] hoursUntilSpike(int[] latencies) {
        // Use a monotonic decreasing stack of indices for O(N) time
        return new int[latencies.length];
    }
}
`,
    },
    solutionCode: {
      python: `def hours_until_spike(latencies: list[int]) -> list[int]:
    wait = [0] * len(latencies)
    stack = []
    for i, val in enumerate(latencies):
        while stack and latencies[stack[-1]] < val:
            prev = stack.pop()
            wait[prev] = i - prev
        stack.append(i)
    return wait
`,
      javascript: `function hoursUntilSpike(latencies) {
  const wait = new Array(latencies.length).fill(0);
  const stack = [];
  for (let i = 0; i < latencies.length; i++) {
    while (stack.length && latencies[stack[stack.length - 1]] < latencies[i]) {
      const prev = stack.pop();
      wait[prev] = i - prev;
    }
    stack.push(i);
  }
  return wait;
}
`,
      csharp: `using System.Collections.Generic;

public class Solution
{
    public int[] HoursUntilSpike(int[] latencies)
    {
        var wait = new int[latencies.Length];
        var stack = new Stack<int>();
        for (int i = 0; i < latencies.Length; i++)
        {
            while (stack.Count > 0 && latencies[stack.Peek()] < latencies[i])
            {
                int prev = stack.Pop();
                wait[prev] = i - prev;
            }
            stack.Push(i);
        }
        return wait;
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int[] hoursUntilSpike(int[] latencies) {
        int[] wait = new int[latencies.length];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < latencies.length; i++) {
            while (!stack.isEmpty() && latencies[stack.peek()] < latencies[i]) {
                int prev = stack.pop();
                wait[prev] = i - prev;
            }
            stack.push(i);
        }
        return wait;
    }
}
`,
    },
    tests: [
      {
        name: 'Resolves nested dips when a major 55 ms spike hits',
        pyCheck: `hours_until_spike([40, 42, 39, 38, 55, 50])`,
        jsCheck: `hoursUntilSpike([40, 42, 39, 38, 55, 50])`,
        csCheck: `new Solution().HoursUntilSpike(new[] { 40, 42, 39, 38, 55, 50 })`,
        javaCheck: `new Solution().hoursUntilSpike(new int[]{40, 42, 39, 38, 55, 50})`,
        expected: [1, 3, 2, 1, 0, 0],
      },
      {
        name: 'Monotonically improving latency yields all zeros',
        pyCheck: `hours_until_spike([90, 80, 70, 60])`,
        jsCheck: `hoursUntilSpike([90, 80, 70, 60])`,
        csCheck: `new Solution().HoursUntilSpike(new[] { 90, 80, 70, 60 })`,
        javaCheck: `new Solution().hoursUntilSpike(new int[]{90, 80, 70, 60})`,
        expected: [0, 0, 0, 0],
      },
      {
        name: 'Equal latency does not count as strictly higher',
        pyCheck: `hours_until_spike([30, 30, 35])`,
        jsCheck: `hoursUntilSpike([30, 30, 35])`,
        csCheck: `new Solution().HoursUntilSpike(new[] { 30, 30, 35 })`,
        javaCheck: `new Solution().hoursUntilSpike(new int[]{30, 30, 35})`,
        expected: [2, 1, 0],
      },
    ],
  },

  {
    id: 'arr-bsearch-shard-cap',
    episode: 'Ep. 29',
    youtubeVideoId: '2XuA7SIk0Rc',
    track: 'Systems',
    sectorCode: 'SECTOR 03 // BINARY SEARCH',
    title: 'Log Archiver: Minimum Disk Shard Capacity',
    difficulty: 'Hard',
    xp: 170,
    summary:
      'Use Binary Search on the Answer Space + a greedy feasibility check to pack ordered log files across at most K disk shards.',
    description: [
      'An observability pipeline archives an ordered sequence of daily log files with sizes `sizes` (in MB) across at most `max_shards` contiguous disk shards—files **cannot** be reordered or split across shards.',
      'Implement `min_shard_capacity(sizes, max_shards)` returning the **minimum shard capacity** (in MB) so that every file fits sequentially within `max_shards` shards!',
    ],
    examples: [
      'Input:  sizes = [12, 8, 15, 10, 6], max_shards = 3\nOutput: 20  (Shards: [12, 8]=20, [15]=15, [10, 6]=16)',
      'Input:  sizes = [5, 5, 5, 5], max_shards = 2\nOutput: 10',
    ],
    radarHints: [
      '"Minimize the maximum bucket capacity" with a monotonic yes/no feasibility check = **Binary Search on Answer**!',
      'Lower bound is `lo = max(sizes)` (every file must fit), upper bound is `hi = sum(sizes)` (all files in 1 shard).',
      'For a candidate `mid`, greedily pack files left-to-right and count how many shards you open; if `shards <= max_shards`, shrink `hi = mid`, else raise `lo = mid + 1`.',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def min_shard_capacity(sizes: list[int], max_shards: int) -> int:
    # Binary search capacity between max(sizes) and sum(sizes)
    pass
`,
      javascript: `function minShardCapacity(sizes, maxShards) {
  // Binary search capacity between max(sizes) and sum(sizes)
  return 0;
}
`,
      csharp: `using System.Linq;

public class Solution
{
    public int MinShardCapacity(int[] sizes, int maxShards)
    {
        // Binary search capacity between sizes.Max() and sizes.Sum()
        return 0;
    }
}
`,
      java: `public class Solution {
    public int minShardCapacity(int[] sizes, int maxShards) {
        // Binary search capacity between max(sizes) and sum(sizes)
        return 0;
    }
}
`,
    },
    solutionCode: {
      python: `def min_shard_capacity(sizes: list[int], max_shards: int) -> int:
    lo, hi = max(sizes), sum(sizes)
    while lo < hi:
        mid = (lo + hi) // 2
        shards, load = 1, 0
        for s in sizes:
            if load + s > mid:
                shards += 1
                load = s
            else:
                load += s
        if shards <= max_shards:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
      javascript: `function minShardCapacity(sizes, maxShards) {
  let lo = Math.max(...sizes);
  let hi = sizes.reduce((a, b) => a + b, 0);
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    let shards = 1, load = 0;
    for (const s of sizes) {
      if (load + s > mid) {
        shards++;
        load = s;
      } else {
        load += s;
      }
    }
    if (shards <= maxShards) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
`,
      csharp: `using System.Linq;

public class Solution
{
    public int MinShardCapacity(int[] sizes, int maxShards)
    {
        int lo = sizes.Max(), hi = sizes.Sum();
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            int shards = 1, load = 0;
            foreach (int s in sizes)
            {
                if (load + s > mid)
                {
                    shards++;
                    load = s;
                }
                else
                {
                    load += s;
                }
            }
            if (shards <= maxShards) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,
      java: `public class Solution {
    public int minShardCapacity(int[] sizes, int maxShards) {
        int lo = 0, hi = 0;
        for (int s : sizes) {
            if (s > lo) lo = s;
            hi += s;
        }
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            int shards = 1, load = 0;
            for (int s : sizes) {
                if (load + s > mid) {
                    shards++;
                    load = s;
                } else {
                    load += s;
                }
            }
            if (shards <= maxShards) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
`,
    },
    tests: [
      {
        name: 'Optimal 3-shard split packs tightly into 20 MB',
        pyCheck: `min_shard_capacity([12, 8, 15, 10, 6], 3)`,
        jsCheck: `minShardCapacity([12, 8, 15, 10, 6], 3)`,
        csCheck: `new Solution().MinShardCapacity(new[] { 12, 8, 15, 10, 6 }, 3)`,
        javaCheck: `new Solution().minShardCapacity(new int[]{12, 8, 15, 10, 6}, 3)`,
        expected: 20,
      },
      {
        name: 'Evenly splits uniform log chunks across 2 shards',
        pyCheck: `min_shard_capacity([5, 5, 5, 5], 2)`,
        jsCheck: `minShardCapacity([5, 5, 5, 5], 2)`,
        csCheck: `new Solution().MinShardCapacity(new[] { 5, 5, 5, 5 }, 2)`,
        javaCheck: `new Solution().minShardCapacity(new int[]{5, 5, 5, 5}, 2)`,
        expected: 10,
      },
      {
        name: 'One shard per file reduces answer to largest single file',
        pyCheck: `min_shard_capacity([7, 25, 10], 3)`,
        jsCheck: `minShardCapacity([7, 25, 10], 3)`,
        csCheck: `new Solution().MinShardCapacity(new[] { 7, 25, 10 }, 3)`,
        javaCheck: `new Solution().minShardCapacity(new int[]{7, 25, 10}, 3)`,
        expected: 25,
      },
    ],
  },

  {
    id: 'sys-kafka-partition-lag',
    episode: 'Ep. 63',
    youtubeVideoId: 'grgffLx4Qjc',
    track: 'Systems',
    sectorCode: 'SECTOR 03 // KAFKA STREAMING',
    title: 'Kafka Consumer Group: Partition Assigner & Lag',
    difficulty: 'Medium',
    xp: 150,
    summary:
      'Assign topic partitions round-robin across a Kafka consumer group and calculate each consumer\'s total offset lag!',
    description: [
      'In Apache Kafka (Episode 63), a topic is split into `num_partitions` append-only logs (`0 .. num_partitions - 1`). Each partition `p` has a latest produced `end_offsets[p]` and a consumer group\'s last `committed_offsets[p]`.',
      'Using Kafka\'s classic **Round-Robin** partition assignor over a sorted list of active `consumers`, partition `p` is assigned to `consumers[p % len(consumers)]`.',
      'Implement `consumer_group_lag(consumers, end_offsets, committed_offsets)` returning a dictionary/map from each `consumer_id` to its **total lag** across all assigned partitions (`max(0, end_offsets[p] - committed_offsets[p])`). Idle consumers with no assigned partitions MUST still appear in the output with lag `0`!',
    ],
    examples: [
      'Input:  consumers = ["c1", "c2"], end_offsets = [120, 85, 200], committed_offsets = [100, 85, 150]\nOutput: {"c1": 70, "c2": 0}  (c1 gets P0 lag 20 + P2 lag 50 = 70; c2 gets P1 lag 0)',
      'Input:  consumers = ["c1", "c2", "c3"], end_offsets = [50, 40], committed_offsets = [10, 25]\nOutput: {"c1": 40, "c2": 15, "c3": 0}  (More consumers than partitions -> c3 sits idle!)',
    ],
    radarHints: [
      'Initialize every consumer in your result map with `0` first so extra idle consumers (`len(consumers) > num_partitions`) are never omitted!',
      'Loop `p` from `0` to `len(end_offsets) - 1`, map `owner = consumers[p % len(consumers)]`, and add `max(0, end_offsets[p] - committed_offsets[p])`.',
      'Remember Kafka\'s Golden Scaling Rule: max active parallelism in one consumer group is capped at `num_partitions`!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def consumer_group_lag(consumers: list[str], end_offsets: list[int], committed_offsets: list[int]) -> dict[str, int]:
    # Assign partitions round-robin and sum offset lag per consumer
    pass
`,
      javascript: `function consumerGroupLag(consumers, endOffsets, committedOffsets) {
  // Assign partitions round-robin and sum offset lag per consumer
  return {};
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public Dictionary<string, int> ConsumerGroupLag(string[] consumers, int[] endOffsets, int[] committedOffsets)
    {
        // Assign partitions round-robin and sum offset lag per consumer
        return new Dictionary<string, int>();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public Map<String, Integer> consumerGroupLag(String[] consumers, int[] endOffsets, int[] committedOffsets) {
        // Assign partitions round-robin and sum offset lag per consumer
        return new LinkedHashMap<>();
    }
}
`,
    },
    solutionCode: {
      python: `def consumer_group_lag(consumers: list[str], end_offsets: list[int], committed_offsets: list[int]) -> dict[str, int]:
    lag = {c: 0 for c in consumers}
    if not consumers:
        return lag
    for p, end_off in enumerate(end_offsets):
        owner = consumers[p % len(consumers)]
        lag[owner] += max(0, end_off - committed_offsets[p])
    return lag
`,
      javascript: `function consumerGroupLag(consumers, endOffsets, committedOffsets) {
  const lag = {};
  for (const c of consumers) lag[c] = 0;
  if (consumers.length === 0) return lag;
  for (let p = 0; p < endOffsets.length; p++) {
    const owner = consumers[p % consumers.length];
    lag[owner] += Math.max(0, endOffsets[p] - committedOffsets[p]);
  }
  return lag;
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public Dictionary<string, int> ConsumerGroupLag(string[] consumers, int[] endOffsets, int[] committedOffsets)
    {
        var lag = new Dictionary<string, int>();
        foreach (var c in consumers) lag[c] = 0;
        if (consumers.Length == 0) return lag;

        for (int p = 0; p < endOffsets.Length; p++)
        {
            var owner = consumers[p % consumers.Length];
            lag[owner] += Math.Max(0, endOffsets[p] - committedOffsets[p]);
        }
        return lag;
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public Map<String, Integer> consumerGroupLag(String[] consumers, int[] endOffsets, int[] committedOffsets) {
        Map<String, Integer> lag = new LinkedHashMap<>();
        for (String c : consumers) lag.put(c, 0);
        if (consumers.length == 0) return lag;

        for (int p = 0; p < endOffsets.length; p++) {
            String owner = consumers[p % consumers.length];
            int delta = Math.max(0, endOffsets[p] - committedOffsets[p]);
            lag.put(owner, lag.get(owner) + delta);
        }
        return lag;
    }
}
`,
    },
    tests: [
      {
        name: 'Round-robin assigns 3 partitions across 2 consumers',
        pyCheck: `consumer_group_lag(["c1", "c2"], [120, 85, 200], [100, 85, 150])`,
        jsCheck: `consumerGroupLag(["c1", "c2"], [120, 85, 200], [100, 85, 150])`,
        csCheck: `new Solution().ConsumerGroupLag(new[] { "c1", "c2" }, new[] { 120, 85, 200 }, new[] { 100, 85, 150 })`,
        javaCheck: `new Solution().consumerGroupLag(new String[]{"c1", "c2"}, new int[]{120, 85, 200}, new int[]{100, 85, 150})`,
        expected: { c1: 70, c2: 0 },
      },
      {
        name: 'Extra idle consumer beyond partition count gets 0 lag',
        pyCheck: `consumer_group_lag(["c1", "c2", "c3"], [50, 40], [10, 25])`,
        jsCheck: `consumerGroupLag(["c1", "c2", "c3"], [50, 40], [10, 25])`,
        csCheck: `new Solution().ConsumerGroupLag(new[] { "c1", "c2", "c3" }, new[] { 50, 40 }, new[] { 10, 25 })`,
        javaCheck: `new Solution().consumerGroupLag(new String[]{"c1", "c2", "c3"}, new int[]{50, 40}, new int[]{10, 25})`,
        expected: { c1: 40, c2: 15, c3: 0 },
      },
      {
        name: 'Caught-up consumer group reports all zeros (clamps negative delta)',
        pyCheck: `consumer_group_lag(["worker-a", "worker-b"], [100, 200], [100, 205])`,
        jsCheck: `consumerGroupLag(["worker-a", "worker-b"], [100, 200], [100, 205])`,
        csCheck: `new Solution().ConsumerGroupLag(new[] { "worker-a", "worker-b" }, new[] { 100, 200 }, new[] { 100, 205 })`,
        javaCheck: `new Solution().consumerGroupLag(new String[]{"worker-a", "worker-b"}, new int[]{100, 200}, new int[]{100, 205})`,
        expected: { 'worker-a': 0, 'worker-b': 0 },
      },
    ],
  },

  {
    id: 'sys-git-merge-base',
    episode: 'Ep. 64',
    youtubeVideoId: 'wmpvd4Z8sBA',
    track: 'Systems',
    sectorCode: 'SECTOR 03 // GIT INTERNALS',
    title: 'Mini-Git Engine: Find Commit DAG Merge Base',
    difficulty: 'Medium',
    xp: 160,
    summary:
      'Walk a Git Commit DAG backward from two branch heads (handling multi-parent merge commits!) to find their closest Merge Base.',
    description: [
      'When you run `git merge feature`, Git inspects the **Commit DAG** (`parents`, mapping each commit hash to its list of parent hashes — `[]` for root commits, 1 parent for normal commits, and 2 parents for merge commits!) to locate the **Merge Base** between `head_a` and `head_b`.',
      'Implement `find_merge_base(parents, head_a, head_b)` returning the common ancestor commit `c` reachable from BOTH `head_a` and `head_b` that minimizes total edge distance `dist(head_a, c) + dist(head_b, c)`.',
      'Break any distance ties alphabetically by commit hash, and return `""` if the two branches share no common ancestor (unrelated histories)!',
    ],
    examples: [
      'Input:  parents = {"c1":[], "c2":["c1"], "c3":["c2"], "c4":["c2"], "c5":["c4"]}, head_a = "c3", head_b = "c5"\nOutput: "c2"  (dist(c3,c2)=1 + dist(c5,c2)=2 = 3)',
      'Input:  Diamond merge DAG {"r":[], "a1":["r"], "b1":["r"], "m1":["a1","b1"], "a2":["m1"], "b2":["b1"]}, head_a="a2", head_b="b2"\nOutput: "b1"  (Merge commit m1 connects a2 to b1!)',
    ],
    radarHints: [
      'Because merge commits can have TWO parents, a Git history is a **DAG** (not a tree) — run Breadth-First Search (BFS) backward from `head_a` to compute `dist_a[node]`.',
      'Run a second BFS backward from `head_b` to compute `dist_b[node]`.',
      'Scan every commit present in BOTH `dist_a` and `dist_b`, picking the minimum `(dist_a[c] + dist_b[c], c)`!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `from collections import deque

def find_merge_base(parents: dict[str, list[str]], head_a: str, head_b: str) -> str:
    # Dual BFS backward through parent pointers to find minimum-distance common ancestor
    pass
`,
      javascript: `function findMergeBase(parents, headA, headB) {
  // Dual BFS backward through parent pointers to find minimum-distance common ancestor
  return "";
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public string FindMergeBase(Dictionary<string, string[]> parents, string headA, string headB)
    {
        // Dual BFS backward through parent pointers to find minimum-distance common ancestor
        return "";
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public String findMergeBase(Map<String, List<String>> parents, String headA, String headB) {
        // Dual BFS backward through parent pointers to find minimum-distance common ancestor
        return "";
    }
}
`,
    },
    solutionCode: {
      python: `from collections import deque

def find_merge_base(parents: dict[str, list[str]], head_a: str, head_b: str) -> str:
    def bfs(start: str) -> dict[str, int]:
        dist = {start: 0}
        q = deque([start])
        while q:
            cur = q.popleft()
            for p in parents.get(cur, []):
                if p not in dist:
                    dist[p] = dist[cur] + 1
                    q.append(p)
        return dist

    da = bfs(head_a)
    db = bfs(head_b)
    common = [c for c in da if c in db]
    if not common:
        return ""
    return min(common, key=lambda c: (da[c] + db[c], c))
`,
      javascript: `function findMergeBase(parents, headA, headB) {
  const bfs = (start) => {
    const dist = new Map([[start, 0]]);
    const q = [start];
    let i = 0;
    while (i < q.length) {
      const cur = q[i++];
      for (const p of (parents[cur] || [])) {
        if (!dist.has(p)) {
          dist.set(p, dist.get(cur) + 1);
          q.push(p);
        }
      }
    }
    return dist;
  };

  const da = bfs(headA);
  const db = bfs(headB);
  let best = "";
  let bestScore = Infinity;
  for (const [c, d1] of da.entries()) {
    if (!db.has(c)) continue;
    const score = d1 + db.get(c);
    if (score < bestScore || (score === bestScore && c < best)) {
      bestScore = score;
      best = c;
    }
  }
  return best;
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public string FindMergeBase(Dictionary<string, string[]> parents, string headA, string headB)
    {
        Dictionary<string, int> Bfs(string start)
        {
            var dist = new Dictionary<string, int> { [start] = 0 };
            var q = new Queue<string>();
            q.Enqueue(start);
            while (q.Count > 0)
            {
                var cur = q.Dequeue();
                if (!parents.TryGetValue(cur, out var ps)) continue;
                foreach (var p in ps)
                {
                    if (!dist.ContainsKey(p))
                    {
                        dist[p] = dist[cur] + 1;
                        q.Enqueue(p);
                    }
                }
            }
            return dist;
        }

        var da = Bfs(headA);
        var db = Bfs(headB);
        string best = "";
        int bestScore = int.MaxValue;

        foreach (var (c, d1) in da)
        {
            if (!db.TryGetValue(c, out int d2)) continue;
            int score = d1 + d2;
            if (score < bestScore || (score == bestScore && string.CompareOrdinal(c, best) < 0))
            {
                bestScore = score;
                best = c;
            }
        }
        return best;
    }
}
`,
      java: `import java.util.*;

public class Solution {
    private Map<String, Integer> bfs(Map<String, List<String>> parents, String start) {
        Map<String, Integer> dist = new HashMap<>();
        Deque<String> q = new ArrayDeque<>();
        dist.put(start, 0);
        q.offer(start);
        while (!q.isEmpty()) {
            String cur = q.poll();
            for (String p : parents.getOrDefault(cur, List.of())) {
                if (!dist.containsKey(p)) {
                    dist.put(p, dist.get(cur) + 1);
                    q.offer(p);
                }
            }
        }
        return dist;
    }

    public String findMergeBase(Map<String, List<String>> parents, String headA, String headB) {
        Map<String, Integer> da = bfs(parents, headA);
        Map<String, Integer> db = bfs(parents, headB);
        String best = "";
        int bestScore = Integer.MAX_VALUE;
        for (Map.Entry<String, Integer> e : da.entrySet()) {
            String c = e.getKey();
            if (!db.containsKey(c)) continue;
            int score = e.getValue() + db.get(c);
            if (score < bestScore || (score == bestScore && c.compareTo(best) < 0)) {
                bestScore = score;
                best = c;
            }
        }
        return best;
    }
}
`,
    },
    tests: [
      {
        name: 'Classic diverged feature branch finds exact fork point c2',
        pyCheck: `find_merge_base({"c1":[],"c2":["c1"],"c3":["c2"],"c4":["c2"],"c5":["c4"]}, "c3", "c5")`,
        jsCheck: `findMergeBase({"c1":[],"c2":["c1"],"c3":["c2"],"c4":["c2"],"c5":["c4"]}, "c3", "c5")`,
        csCheck: `new Solution().FindMergeBase(new Dictionary<string, string[]> { ["c1"] = Array.Empty<string>(), ["c2"] = new[] { "c1" }, ["c3"] = new[] { "c2" }, ["c4"] = new[] { "c2" }, ["c5"] = new[] { "c4" } }, "c3", "c5")`,
        javaCheck: `new Solution().findMergeBase(Map.of("c1", List.of(), "c2", List.of("c1"), "c3", List.of("c2"), "c4", List.of("c2"), "c5", List.of("c4")), "c3", "c5")`,
        expected: 'c2',
      },
      {
        name: 'Traverses 2-parent merge commit in diamond DAG to find b1',
        pyCheck: `find_merge_base({"r":[],"a1":["r"],"b1":["r"],"m1":["a1","b1"],"a2":["m1"],"b2":["b1"]}, "a2", "b2")`,
        jsCheck: `findMergeBase({"r":[],"a1":["r"],"b1":["r"],"m1":["a1","b1"],"a2":["m1"],"b2":["b1"]}, "a2", "b2")`,
        csCheck: `new Solution().FindMergeBase(new Dictionary<string, string[]> { ["r"] = Array.Empty<string>(), ["a1"] = new[] { "r" }, ["b1"] = new[] { "r" }, ["m1"] = new[] { "a1", "b1" }, ["a2"] = new[] { "m1" }, ["b2"] = new[] { "b1" } }, "a2", "b2")`,
        javaCheck: `new Solution().findMergeBase(Map.of("r", List.of(), "a1", List.of("r"), "b1", List.of("r"), "m1", List.of("a1", "b1"), "a2", List.of("m1"), "b2", List.of("b1")), "a2", "b2")`,
        expected: 'b1',
      },
      {
        name: 'Fast-forward ancestor returns the ancestor head itself',
        pyCheck: `find_merge_base({"c1":[],"c2":["c1"],"c3":["c2"]}, "c1", "c3")`,
        jsCheck: `findMergeBase({"c1":[],"c2":["c1"],"c3":["c2"]}, "c1", "c3")`,
        csCheck: `new Solution().FindMergeBase(new Dictionary<string, string[]> { ["c1"] = Array.Empty<string>(), ["c2"] = new[] { "c1" }, ["c3"] = new[] { "c2" } }, "c1", "c3")`,
        javaCheck: `new Solution().findMergeBase(Map.of("c1", List.of(), "c2", List.of("c1"), "c3", List.of("c2")), "c1", "c3")`,
        expected: 'c1',
      },
      {
        name: 'Unrelated orphan histories return empty string',
        pyCheck: `find_merge_base({"a1":[],"b1":[]}, "a1", "b1")`,
        jsCheck: `findMergeBase({"a1":[],"b1":[]}, "a1", "b1")`,
        csCheck: `new Solution().FindMergeBase(new Dictionary<string, string[]> { ["a1"] = Array.Empty<string>(), ["b1"] = Array.Empty<string>() }, "a1", "b1")`,
        javaCheck: `new Solution().findMergeBase(Map.of("a1", List.of(), "b1", List.of()), "a1", "b1")`,
        expected: '',
      },
    ],
  },

  {
    id: 'sys-lz77-compressor',
    episode: 'Ep. 65',
    youtubeVideoId: 'hmfsOqpNuTM',
    track: 'Systems',
    sectorCode: 'SECTOR 03 // DATA COMPRESSION',
    title: 'Mini-DEFLATE: LZ77 Sliding Window Compressor',
    difficulty: 'Medium',
    xp: 165,
    summary:
      'Compress a string using the exact LZ77 sliding-window back-reference engine (including overlapping self-copies!) powering gzip, PNG, and ZIP.',
    description: [
      'Before Huffman coding runs inside **DEFLATE (gzip, ZIP, PNG)**, **LZ77** scans a sliding lookback window of the previous `window_size` characters to replace repeated substrings with compact back-reference pointers.',
      'Implement `lz77_compress(text, window_size)` returning a list of string tokens. At index `i`, search all lookback distances `1 <= dist <= min(window_size, i)` for the longest matching substring starting at `i - dist` (overlapping matches where `i - dist + k >= i` are allowed — that is how DEFLATE crushes repeated runs!).',
      'If the longest match has length `>= 3`, emit `"@<dist>,<len>"` (for example `"@7,4"`) and advance `i` by `len`. Break length ties by choosing the **smallest `dist`** (most recent match). Otherwise, emit the single literal character `text[i]` and advance `i` by `1`.',
    ],
    examples: [
      'Input:  text = "abracadabra", window_size = 10\nOutput: ["a", "b", "r", "a", "c", "a", "d", "@7,4"]  ("abra" repeats 7 chars back!)',
      'Input:  text = "aaaaaaaa", window_size = 8\nOutput: ["a", "@1,7"]  (Overlapping self-copy crushes 8 bytes into 2 tokens!)',
    ],
    radarHints: [
      'Scan `dist` from `1` up to `min(window_size, i)` and only update `best_len` on strict `length > best_len` — that automatically breaks ties in favor of the smallest distance!',
      'Compare `text[i - dist + length] == text[i + length]` character-by-character so matches naturally extend across `i` for run-length self-copies like `"a"` -> `"aaaaaaaa"`.',
      'Only emit `"@dist,len"` when `best_len >= 3` — shorter matches cost more bits than raw literals in real DEFLATE!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def lz77_compress(text: str, window_size: int) -> list[str]:
    # Greedy LZ77 sliding-window encoder with minimum match length 3
    pass
`,
      javascript: `function lz77Compress(text, windowSize) {
  // Greedy LZ77 sliding-window encoder with minimum match length 3
  return [];
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public string[] Lz77Compress(string text, int windowSize)
    {
        // Greedy LZ77 sliding-window encoder with minimum match length 3
        return Array.Empty<string>();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public List<String> lz77Compress(String text, int windowSize) {
        // Greedy LZ77 sliding-window encoder with minimum match length 3
        return new ArrayList<>();
    }
}
`,
    },
    solutionCode: {
      python: `def lz77_compress(text: str, window_size: int) -> list[str]:
    out = []
    i = 0
    n = len(text)
    while i < n:
        best_len = 0
        best_dist = 0
        max_dist = min(window_size, i)
        for dist in range(1, max_dist + 1):
            length = 0
            while i + length < n and text[i - dist + length] == text[i + length]:
                length += 1
            if length > best_len:
                best_len = length
                best_dist = dist
        if best_len >= 3:
            out.append(f"@{best_dist},{best_len}")
            i += best_len
        else:
            out.append(text[i])
            i += 1
    return out
`,
      javascript: `function lz77Compress(text, windowSize) {
  const out = [];
  let i = 0;
  const n = text.length;
  while (i < n) {
    let bestLen = 0;
    let bestDist = 0;
    const maxDist = Math.min(windowSize, i);
    for (let dist = 1; dist <= maxDist; dist++) {
      let len = 0;
      while (i + len < n && text[i - dist + len] === text[i + len]) {
        len++;
      }
      if (len > bestLen) {
        bestLen = len;
        bestDist = dist;
      }
    }
    if (bestLen >= 3) {
      out.push("@" + bestDist + "," + bestLen);
      i += bestLen;
    } else {
      out.push(text[i]);
      i += 1;
    }
  }
  return out;
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public string[] Lz77Compress(string text, int windowSize)
    {
        var outTokens = new List<string>();
        int i = 0, n = text.Length;
        while (i < n)
        {
            int bestLen = 0, bestDist = 0;
            int maxDist = Math.Min(windowSize, i);
            for (int dist = 1; dist <= maxDist; dist++)
            {
                int len = 0;
                while (i + len < n && text[i - dist + len] == text[i + len])
                {
                    len++;
                }
                if (len > bestLen)
                {
                    bestLen = len;
                    bestDist = dist;
                }
            }
            if (bestLen >= 3)
            {
                outTokens.Add($"@{bestDist},{bestLen}");
                i += bestLen;
            }
            else
            {
                outTokens.Add(text[i].ToString());
                i += 1;
            }
        }
        return outTokens.ToArray();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public List<String> lz77Compress(String text, int windowSize) {
        List<String> out = new ArrayList<>();
        int i = 0, n = text.length();
        while (i < n) {
            int bestLen = 0, bestDist = 0;
            int maxDist = Math.min(windowSize, i);
            for (int dist = 1; dist <= maxDist; dist++) {
                int len = 0;
                while (i + len < n && text.charAt(i - dist + len) == text.charAt(i + len)) {
                    len++;
                }
                if (len > bestLen) {
                    bestLen = len;
                    bestDist = dist;
                }
            }
            if (bestLen >= 3) {
                out.add("@" + bestDist + "," + bestLen);
                i += bestLen;
            } else {
                out.add(String.valueOf(text.charAt(i)));
                i += 1;
            }
        }
        return out;
    }
}
`,
    },
    tests: [
      {
        name: 'Compresses repeated "abra" inside sliding window',
        pyCheck: `lz77_compress("abracadabra", 10)`,
        jsCheck: `lz77Compress("abracadabra", 10)`,
        csCheck: `new Solution().Lz77Compress("abracadabra", 10)`,
        javaCheck: `new Solution().lz77Compress("abracadabra", 10)`,
        expected: ['a', 'b', 'r', 'a', 'c', 'a', 'd', '@7,4'],
      },
      {
        name: 'Overlapping self-copy crushes repeated run like real DEFLATE',
        pyCheck: `lz77_compress("aaaaaaaa", 8)`,
        jsCheck: `lz77Compress("aaaaaaaa", 8)`,
        csCheck: `new Solution().Lz77Compress("aaaaaaaa", 8)`,
        javaCheck: `new Solution().lz77Compress("aaaaaaaa", 8)`,
        expected: ['a', '@1,7'],
      },
      {
        name: 'Respects sliding window eviction when match falls out of range',
        pyCheck: `lz77_compress("xyz12345xyz", 5)`,
        jsCheck: `lz77Compress("xyz12345xyz", 5)`,
        csCheck: `new Solution().Lz77Compress("xyz12345xyz", 5)`,
        javaCheck: `new Solution().lz77Compress("xyz12345xyz", 5)`,
        expected: ['x', 'y', 'z', '1', '2', '3', '4', '5', 'x', 'y', 'z'],
      },
      {
        name: 'Tie-breaks equal-length matches by picking smallest distance',
        pyCheck: `lz77_compress("abcXabcYabc", 10)`,
        jsCheck: `lz77Compress("abcXabcYabc", 10)`,
        csCheck: `new Solution().Lz77Compress("abcXabcYabc", 10)`,
        javaCheck: `new Solution().lz77Compress("abcXabcYabc", 10)`,
        expected: ['a', 'b', 'c', 'X', '@4,3', 'Y', '@4,3'],
      },
    ],
  },

  {
    id: 'db-vector-ivf-search',
    episode: 'Ep. 66',
    youtubeVideoId: 'rH-ezk37CRA',
    track: 'Databases',
    sectorCode: 'SECTOR 06 // VECTOR DATABASES',
    title: 'Mini-VectorDB: IVF Centroid & Cosine Top-K Search',
    difficulty: 'Medium',
    xp: 170,
    summary:
      'Build an Inverted File (IVF) Approximate Nearest Neighbor search engine using Cosine Similarity and configurable nprobe cluster routing.',
    description: [
      'Scanning 100 million 1536-dimensional embeddings one by one is too slow for real-time AI & RAG search. Production vector databases (Faiss, pgvector, Milvus, Qdrant) partition vectors into **Voronoi clusters** around learned `centroids` — an **Inverted File (IVF)** index.',
      'Implement `ivf_search(centroids, docs, doc_clusters, query, nprobe, k)`: First, compute **Cosine Similarity** between `query` and every centroid, picking the top `nprobe` closest centroids (tie-break by smaller centroid index).',
      'Second, scan **ONLY** the documents `i` whose assigned cluster `doc_clusters[i]` is inside those `nprobe` probed clusters. Rank them by descending Cosine Similarity to `query` (tie-break by smaller document index; treat zero-norm vectors as `0.0` similarity) and return the top `k` document indices!',
    ],
    examples: [
      'Input:  centroids=[[1,0],[0,1]], docs=[[0.9,0.1],[0.8,0.6],[0.1,0.9],[0.99,0.01]], doc_clusters=[0,0,1,0], query=[1,0], nprobe=1, k=2\nOutput: [3, 0]  (Probes cluster 0 only -> doc 3 beats doc 0!)',
      'Input:  Boundary recall test: query=[0.8,0.6] near Voronoi border -> nprobe=1 returns [0] (misses doc 1 in cluster 1!), while nprobe=2 returns [1, 0]!',
    ],
    radarHints: [
      'Write a clean `cosine(a, b)` helper: `dot(a, b) / (sqrt(sum(x^2)) * sqrt(sum(y^2)))`, returning `0.0` if either norm is `0`.',
      'Stage 1 (Coarse Quantizer): score all `centroids`, sort by `(-sim, centroid_idx)`, and place the top `nprobe` centroid IDs into a hash set.',
      'Stage 2 (Fine Posting-List Scan): score only `docs[i]` where `doc_clusters[i]` is in the probed set, sort by `(-sim, doc_idx)`, and slice the first `k` IDs!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `import math

def ivf_search(
    centroids: list[list[float]],
    docs: list[list[float]],
    doc_clusters: list[int],
    query: list[float],
    nprobe: int,
    k: int,
) -> list[int]:
    # 1. Pick top nprobe centroids by cosine similarity
    # 2. Scan only docs belonging to probed clusters and return top k doc IDs
    pass
`,
      javascript: `function ivfSearch(centroids, docs, docClusters, query, nprobe, k) {
  // 1. Pick top nprobe centroids by cosine similarity
  // 2. Scan only docs belonging to probed clusters and return top k doc IDs
  return [];
}
`,
      csharp: `using System;
using System.Collections.Generic;
using System.Linq;

public class Solution
{
    public int[] IvfSearch(double[][] centroids, double[][] docs, int[] docClusters, double[] query, int nprobe, int k)
    {
        // 1. Pick top nprobe centroids by cosine similarity
        // 2. Scan only docs belonging to probed clusters and return top k doc IDs
        return Array.Empty<int>();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int[] ivfSearch(double[][] centroids, double[][] docs, int[] docClusters, double[] query, int nprobe, int k) {
        // 1. Pick top nprobe centroids by cosine similarity
        // 2. Scan only docs belonging to probed clusters and return top k doc IDs
        return new int[0];
    }
}
`,
    },
    solutionCode: {
      python: `import math

def ivf_search(
    centroids: list[list[float]],
    docs: list[list[float]],
    doc_clusters: list[int],
    query: list[float],
    nprobe: int,
    k: int,
) -> list[int]:
    def cosine(a: list[float], b: list[float]) -> float:
        dot = sum(x * y for x, y in zip(a, b))
        na = math.sqrt(sum(x * x for x in a))
        nb = math.sqrt(sum(y * y for y in b))
        if na == 0.0 or nb == 0.0:
            return 0.0
        return dot / (na * nb)

    centroid_scores = [(cosine(query, c), idx) for idx, c in enumerate(centroids)]
    centroid_scores.sort(key=lambda item: (-item[0], item[1]))
    probed = {idx for _, idx in centroid_scores[:nprobe]}

    candidates = []
    for doc_id, vec in enumerate(docs):
        if doc_clusters[doc_id] in probed:
            candidates.append((cosine(query, vec), doc_id))

    candidates.sort(key=lambda item: (-item[0], item[1]))
    return [doc_id for _, doc_id in candidates[:k]]
`,
      javascript: `function ivfSearch(centroids, docs, docClusters, query, nprobe, k) {
  function cosine(a, b) {
    let dot = 0, na = 0, nb = 0;
    for (let i = 0; i < a.length; i++) {
      dot += a[i] * b[i];
      na += a[i] * a[i];
      nb += b[i] * b[i];
    }
    if (na === 0 || nb === 0) return 0;
    return dot / (Math.sqrt(na) * Math.sqrt(nb));
  }

  const cScores = centroids.map((c, idx) => ({ idx, sim: cosine(query, c) }));
  cScores.sort((a, b) => (b.sim !== a.sim ? b.sim - a.sim : a.idx - b.idx));
  const probed = new Set(cScores.slice(0, nprobe).map((x) => x.idx));

  const candidates = [];
  for (let i = 0; i < docs.length; i++) {
    if (probed.has(docClusters[i])) {
      candidates.push({ id: i, sim: cosine(query, docs[i]) });
    }
  }
  candidates.sort((a, b) => (b.sim !== a.sim ? b.sim - a.sim : a.id - b.id));
  return candidates.slice(0, k).map((x) => x.id);
}
`,
      csharp: `using System;
using System.Collections.Generic;
using System.Linq;

public class Solution
{
    private static double Cosine(double[] a, double[] b)
    {
        double dot = 0, na = 0, nb = 0;
        for (int i = 0; i < a.Length; i++)
        {
            dot += a[i] * b[i];
            na += a[i] * a[i];
            nb += b[i] * b[i];
        }
        if (na == 0.0 || nb == 0.0) return 0.0;
        return dot / (Math.Sqrt(na) * Math.Sqrt(nb));
    }

    public int[] IvfSearch(double[][] centroids, double[][] docs, int[] docClusters, double[] query, int nprobe, int k)
    {
        var probed = centroids
            .Select((c, idx) => (Sim: Cosine(query, c), Idx: idx))
            .OrderByDescending(x => x.Sim)
            .ThenBy(x => x.Idx)
            .Take(nprobe)
            .Select(x => x.Idx)
            .ToHashSet();

        var candidates = new List<(double Sim, int Id)>();
        for (int i = 0; i < docs.Length; i++)
        {
            if (probed.Contains(docClusters[i]))
            {
                candidates.Add((Cosine(query, docs[i]), i));
            }
        }
        return candidates
            .OrderByDescending(x => x.Sim)
            .ThenBy(x => x.Id)
            .Take(k)
            .Select(x => x.Id)
            .ToArray();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    private double cosine(double[] a, double[] b) {
        double dot = 0, na = 0, nb = 0;
        for (int i = 0; i < a.length; i++) {
            dot += a[i] * b[i];
            na += a[i] * a[i];
            nb += b[i] * b[i];
        }
        if (na == 0.0 || nb == 0.0) return 0.0;
        return dot / (Math.sqrt(na) * Math.sqrt(nb));
    }

    public int[] ivfSearch(double[][] centroids, double[][] docs, int[] docClusters, double[] query, int nprobe, int k) {
        List<double[]> cScores = new ArrayList<>();
        for (int i = 0; i < centroids.length; i++) {
            cScores.add(new double[]{cosine(query, centroids[i]), i});
        }
        cScores.sort((a, b) -> {
            int cmp = Double.compare(b[0], a[0]);
            return cmp != 0 ? cmp : Double.compare(a[1], b[1]);
        });
        Set<Integer> probed = new HashSet<>();
        for (int i = 0; i < Math.min(nprobe, cScores.size()); i++) {
            probed.add((int) cScores.get(i)[1]);
        }

        List<double[]> candidates = new ArrayList<>();
        for (int i = 0; i < docs.length; i++) {
            if (probed.contains(docClusters[i])) {
                candidates.add(new double[]{cosine(query, docs[i]), i});
            }
        }
        candidates.sort((a, b) -> {
            int cmp = Double.compare(b[0], a[0]);
            return cmp != 0 ? cmp : Double.compare(a[1], b[1]);
        });
        int count = Math.min(k, candidates.size());
        int[] res = new int[count];
        for (int i = 0; i < count; i++) {
            res[i] = (int) candidates.get(i)[1];
        }
        return res;
    }
}
`,
    },
    tests: [
      {
        name: 'Single-cluster probe (nprobe=1) ranks cluster 0 documents cleanly',
        pyCheck: `ivf_search([[1.0, 0.0], [0.0, 1.0]], [[0.9, 0.1], [0.8, 0.6], [0.1, 0.9], [0.99, 0.01]], [0, 0, 1, 0], [1.0, 0.0], 1, 2)`,
        jsCheck: `ivfSearch([[1.0, 0.0], [0.0, 1.0]], [[0.9, 0.1], [0.8, 0.6], [0.1, 0.9], [0.99, 0.01]], [0, 0, 1, 0], [1.0, 0.0], 1, 2)`,
        csCheck: `new Solution().IvfSearch(new[] { new[] { 1.0, 0.0 }, new[] { 0.0, 1.0 } }, new[] { new[] { 0.9, 0.1 }, new[] { 0.8, 0.6 }, new[] { 0.1, 0.9 }, new[] { 0.99, 0.01 } }, new[] { 0, 0, 1, 0 }, new[] { 1.0, 0.0 }, 1, 2)`,
        javaCheck: `new Solution().ivfSearch(new double[][]{{1.0, 0.0}, {0.0, 1.0}}, new double[][]{{0.9, 0.1}, {0.8, 0.6}, {0.1, 0.9}, {0.99, 0.01}}, new int[]{0, 0, 1, 0}, new double[]{1.0, 0.0}, 1, 2)`,
        expected: [3, 0],
      },
      {
        name: 'Voronoi boundary miss with nprobe=1 skips closer doc in cluster 1',
        pyCheck: `ivf_search([[1.0, 0.0], [0.0, 1.0]], [[1.0, 0.0], [0.75, 0.66], [0.0, 1.0]], [0, 1, 1], [0.8, 0.6], 1, 1)`,
        jsCheck: `ivfSearch([[1.0, 0.0], [0.0, 1.0]], [[1.0, 0.0], [0.75, 0.66], [0.0, 1.0]], [0, 1, 1], [0.8, 0.6], 1, 1)`,
        csCheck: `new Solution().IvfSearch(new[] { new[] { 1.0, 0.0 }, new[] { 0.0, 1.0 } }, new[] { new[] { 1.0, 0.0 }, new[] { 0.75, 0.66 }, new[] { 0.0, 1.0 } }, new[] { 0, 1, 1 }, new[] { 0.8, 0.6 }, 1, 1)`,
        javaCheck: `new Solution().ivfSearch(new double[][]{{1.0, 0.0}, {0.0, 1.0}}, new double[][]{{1.0, 0.0}, {0.75, 0.66}, {0.0, 1.0}}, new int[]{0, 1, 1}, new double[]{0.8, 0.6}, 1, 1)`,
        expected: [0],
      },
      {
        name: 'Bumping nprobe=2 recovers true nearest neighbor across Voronoi border',
        pyCheck: `ivf_search([[1.0, 0.0], [0.0, 1.0]], [[1.0, 0.0], [0.75, 0.66], [0.0, 1.0]], [0, 1, 1], [0.8, 0.6], 2, 2)`,
        jsCheck: `ivfSearch([[1.0, 0.0], [0.0, 1.0]], [[1.0, 0.0], [0.75, 0.66], [0.0, 1.0]], [0, 1, 1], [0.8, 0.6], 2, 2)`,
        csCheck: `new Solution().IvfSearch(new[] { new[] { 1.0, 0.0 }, new[] { 0.0, 1.0 } }, new[] { new[] { 1.0, 0.0 }, new[] { 0.75, 0.66 }, new[] { 0.0, 1.0 } }, new[] { 0, 1, 1 }, new[] { 0.8, 0.6 }, 2, 2)`,
        javaCheck: `new Solution().ivfSearch(new double[][]{{1.0, 0.0}, {0.0, 1.0}}, new double[][]{{1.0, 0.0}, {0.75, 0.66}, {0.0, 1.0}}, new int[]{0, 1, 1}, new double[]{0.8, 0.6}, 2, 2)`,
        expected: [1, 0],
      },
      {
        name: '3D multi-cluster probe (nprobe=2, k=3) excludes unprobed cluster 2',
        pyCheck: `ivf_search([[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [0.0, 0.0, 1.0]], [[0.9, 0.1, 0.0], [0.0, 0.9, 0.1], [0.0, 0.1, 0.9], [0.6, 0.8, 0.0], [0.2, 0.2, 0.95]], [0, 1, 2, 1, 2], [0.5, 0.85, 0.1], 2, 3)`,
        jsCheck: `ivfSearch([[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [0.0, 0.0, 1.0]], [[0.9, 0.1, 0.0], [0.0, 0.9, 0.1], [0.0, 0.1, 0.9], [0.6, 0.8, 0.0], [0.2, 0.2, 0.95]], [0, 1, 2, 1, 2], [0.5, 0.85, 0.1], 2, 3)`,
        csCheck: `new Solution().IvfSearch(new[] { new[] { 1.0, 0.0, 0.0 }, new[] { 0.0, 1.0, 0.0 }, new[] { 0.0, 0.0, 1.0 } }, new[] { new[] { 0.9, 0.1, 0.0 }, new[] { 0.0, 0.9, 0.1 }, new[] { 0.0, 0.1, 0.9 }, new[] { 0.6, 0.8, 0.0 }, new[] { 0.2, 0.2, 0.95 } }, new[] { 0, 1, 2, 1, 2 }, new[] { 0.5, 0.85, 0.1 }, 2, 3)`,
        javaCheck: `new Solution().ivfSearch(new double[][]{{1.0, 0.0, 0.0}, {0.0, 1.0, 0.0}, {0.0, 0.0, 1.0}}, new double[][]{{0.9, 0.1, 0.0}, {0.0, 0.9, 0.1}, {0.0, 0.1, 0.9}, {0.6, 0.8, 0.0}, {0.2, 0.2, 0.95}}, new int[]{0, 1, 2, 1, 2}, new double[]{0.5, 0.85, 0.1}, 2, 3)`,
        expected: [3, 1, 0],
      },
    ],
  },

  {
    id: 'db-cassandra-token-ring',
    episode: 'Ep. 67',
    youtubeVideoId: '1xxQrPKWmiE',
    track: 'Databases',
    sectorCode: 'SECTOR 06 // WIDE-COLUMN STORES',
    title: 'Mini-Cassandra: Consistent Hashing Vnode Ring & Replica Router',
    difficulty: 'Medium',
    xp: 170,
    summary:
      'Route partition tokens clockwise around a Cassandra Consistent Hashing Virtual-Node (vnode) ring to select RF distinct physical replicas.',
    description: [
      'Apache Cassandra has **no leader node** — any coordinator node can route a read or write directly to the exact replica servers holding a partition using a **Consistent Hashing Token Ring**.',
      'To keep load balanced evenly across hardware, each physical node owns multiple **Virtual Nodes (vnodes)** scattered at integer positions around the ring (`vnode_tokens[i]` is owned by physical host `vnode_nodes[i]`). Note that the input arrays may be **unsorted**.',
      'Implement `route_replicas(vnode_tokens, vnode_nodes, key_token, rf)`: sort all vnodes by ascending token, locate the first vnode with `token >= key_token` (wrapping around to the smallest token if `key_token` exceeds every vnode token!), and walk clockwise collecting up to `rf` **distinct physical node names** (skipping any duplicate vnodes owned by a node already selected).',
    ],
    examples: [
      'Input:  vnode_tokens=[10,30,50,70,90], vnode_nodes=["N1","N2","N2","N3","N1"], key_token=25, rf=3\nOutput: ["N2", "N3", "N1"]  (Starts at token 30 -> N2, skips duplicate N2 at 50, adds N3 at 70 & N1 at 90!)',
      'Input:  vnode_tokens=[100,200,300,400], vnode_nodes=["east-1","west-1","central-1","east-1"], key_token=450, rf=3\nOutput: ["east-1", "west-1", "central-1"]  (Wraps around past max token 400 back to 100!)',
    ],
    radarHints: [
      'Pair `(vnode_tokens[i], vnode_nodes[i])` and sort by token ascending first — ring ownership requires sorted clockwise order!',
      'Use Binary Search (`bisect_left`) to find the starting index `start` where `token >= key_token`; if `start == len(ring)`, wrap around to `0`!',
      'Walk at most `len(ring)` steps using `(start + step) % len(ring)`, tracking selected physical hosts in a `seen` hash set until `len(replicas) == rf`!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `from bisect import bisect_left

def route_replicas(
    vnode_tokens: list[int],
    vnode_nodes: list[str],
    key_token: int,
    rf: int,
) -> list[str]:
    # Sort vnodes by token, binary-search start, walk clockwise picking RF distinct physical hosts
    pass
`,
      javascript: `function routeReplicas(vnodeTokens, vnodeNodes, keyToken, rf) {
  // Sort vnodes by token, binary-search start, walk clockwise picking RF distinct physical hosts
  return [];
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public string[] RouteReplicas(int[] vnodeTokens, string[] vnodeNodes, int keyToken, int rf)
    {
        // Sort vnodes by token, binary-search start, walk clockwise picking RF distinct physical hosts
        return Array.Empty<string>();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public List<String> routeReplicas(int[] vnodeTokens, String[] vnodeNodes, int keyToken, int rf) {
        // Sort vnodes by token, binary-search start, walk clockwise picking RF distinct physical hosts
        return new ArrayList<>();
    }
}
`,
    },
    solutionCode: {
      python: `from bisect import bisect_left

def route_replicas(
    vnode_tokens: list[int],
    vnode_nodes: list[str],
    key_token: int,
    rf: int,
) -> list[str]:
    ring = sorted(zip(vnode_tokens, vnode_nodes), key=lambda x: x[0])
    n = len(ring)
    if n == 0 or rf <= 0:
        return []
    tokens = [t for t, _ in ring]
    start = bisect_left(tokens, key_token)
    if start == n:
        start = 0

    replicas = []
    seen = set()
    for step in range(n):
        _, host = ring[(start + step) % n]
        if host not in seen:
            seen.add(host)
            replicas.append(host)
            if len(replicas) == rf:
                break
    return replicas
`,
      javascript: `function routeReplicas(vnodeTokens, vnodeNodes, keyToken, rf) {
  const n = vnodeTokens.length;
  if (n === 0 || rf <= 0) return [];
  const ring = vnodeTokens
    .map((token, i) => ({ token, host: vnodeNodes[i] }))
    .sort((a, b) => a.token - b.token);

  let lo = 0, hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (ring[mid].token < keyToken) lo = mid + 1;
    else hi = mid;
  }
  const start = lo === n ? 0 : lo;

  const replicas = [];
  const seen = new Set();
  for (let step = 0; step < n && replicas.length < rf; step++) {
    const host = ring[(start + step) % n].host;
    if (!seen.has(host)) {
      seen.add(host);
      replicas.push(host);
    }
  }
  return replicas;
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public string[] RouteReplicas(int[] vnodeTokens, string[] vnodeNodes, int keyToken, int rf)
    {
        int n = vnodeTokens.Length;
        if (n == 0 || rf <= 0) return Array.Empty<string>();
        var ring = new (int Token, string Host)[n];
        for (int i = 0; i < n; i++) ring[i] = (vnodeTokens[i], vnodeNodes[i]);
        Array.Sort(ring, (a, b) => a.Token.CompareTo(b.Token));

        int lo = 0, hi = n;
        while (lo < hi)
        {
            int mid = (lo + hi) >> 1;
            if (ring[mid].Token < keyToken) lo = mid + 1;
            else hi = mid;
        }
        int start = lo == n ? 0 : lo;

        var replicas = new List<string>();
        var seen = new HashSet<string>();
        for (int step = 0; step < n && replicas.Count < rf; step++)
        {
            string host = ring[(start + step) % n].Host;
            if (seen.Add(host)) replicas.Add(host);
        }
        return replicas.ToArray();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public List<String> routeReplicas(int[] vnodeTokens, String[] vnodeNodes, int keyToken, int rf) {
        int n = vnodeTokens.length;
        List<String> replicas = new ArrayList<>();
        if (n == 0 || rf <= 0) return replicas;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, Comparator.comparingInt(i -> vnodeTokens[i]));

        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (vnodeTokens[order[mid]] < keyToken) lo = mid + 1;
            else hi = mid;
        }
        int start = (lo == n) ? 0 : lo;

        Set<String> seen = new HashSet<>();
        for (int step = 0; step < n && replicas.size() < rf; step++) {
            String host = vnodeNodes[order[(start + step) % n]];
            if (seen.add(host)) replicas.add(host);
        }
        return replicas;
    }
}
`,
    },
    tests: [
      {
        name: 'Skips duplicate consecutive vnodes on the same physical host',
        pyCheck: `route_replicas([10, 30, 50, 70, 90], ["N1", "N2", "N2", "N3", "N1"], 25, 3)`,
        jsCheck: `routeReplicas([10, 30, 50, 70, 90], ["N1", "N2", "N2", "N3", "N1"], 25, 3)`,
        csCheck: `new Solution().RouteReplicas(new[] { 10, 30, 50, 70, 90 }, new[] { "N1", "N2", "N2", "N3", "N1" }, 25, 3)`,
        javaCheck: `new Solution().routeReplicas(new int[]{10, 30, 50, 70, 90}, new String[]{"N1", "N2", "N2", "N3", "N1"}, 25, 3)`,
        expected: ['N2', 'N3', 'N1'],
      },
      {
        name: 'Wraps around ring past max token back to smallest vnode',
        pyCheck: `route_replicas([100, 200, 300, 400], ["east-1", "west-1", "central-1", "east-1"], 450, 3)`,
        jsCheck: `routeReplicas([100, 200, 300, 400], ["east-1", "west-1", "central-1", "east-1"], 450, 3)`,
        csCheck: `new Solution().RouteReplicas(new[] { 100, 200, 300, 400 }, new[] { "east-1", "west-1", "central-1", "east-1" }, 450, 3)`,
        javaCheck: `new Solution().routeReplicas(new int[]{100, 200, 300, 400}, new String[]{"east-1", "west-1", "central-1", "east-1"}, 450, 3)`,
        expected: ['east-1', 'west-1', 'central-1'],
      },
      {
        name: 'Handles unsorted input vnodes and exact token boundary hit',
        pyCheck: `route_replicas([80, 20, 60, 40, 100], ["B", "A", "C", "A", "B"], 40, 3)`,
        jsCheck: `routeReplicas([80, 20, 60, 40, 100], ["B", "A", "C", "A", "B"], 40, 3)`,
        csCheck: `new Solution().RouteReplicas(new[] { 80, 20, 60, 40, 100 }, new[] { "B", "A", "C", "A", "B" }, 40, 3)`,
        javaCheck: `new Solution().routeReplicas(new int[]{80, 20, 60, 40, 100}, new String[]{"B", "A", "C", "A", "B"}, 40, 3)`,
        expected: ['A', 'C', 'B'],
      },
      {
        name: 'Caps gracefully when RF exceeds unique physical hosts',
        pyCheck: `route_replicas([5, 15, 25, 35], ["db-1", "db-2", "db-1", "db-2"], 12, 3)`,
        jsCheck: `routeReplicas([5, 15, 25, 35], ["db-1", "db-2", "db-1", "db-2"], 12, 3)`,
        csCheck: `new Solution().RouteReplicas(new[] { 5, 15, 25, 35 }, new[] { "db-1", "db-2", "db-1", "db-2" }, 12, 3)`,
        javaCheck: `new Solution().routeReplicas(new int[]{5, 15, 25, 35}, new String[]{"db-1", "db-2", "db-1", "db-2"}, 12, 3)`,
        expected: ['db-2', 'db-1'],
      },
    ],
  },

  {
    id: 'db-rocksdb-lsm-compaction',
    episode: 'Ep. 68',
    youtubeVideoId: 'ltaxNTJblS4',
    track: 'Databases',
    sectorCode: 'SECTOR 06 // EMBEDDED LSM ENGINES',
    title: 'Mini-RocksDB: LSM Compaction & Tombstone Merger',
    difficulty: 'Medium',
    xp: 170,
    summary:
      'Compact overlapping RocksDB SSTable entries by highest InternalKey sequence number while handling mid-level vs. bottommost Tombstone dropping.',
    description: [
      'Every write inside **RocksDB** (the embedded LSM-Tree engine powering CockroachDB, TiKV, MyRocks, and Kafka Streams) is tagged with a monotonically increasing **Sequence Number** (`seqs[i]`). Deletes do not erase bytes—they write a `"__DEL__"` **Tombstone**.',
      'Implement `compact_sstables(keys, values, seqs, is_bottommost)`: merge all entries so each distinct key keeps ONLY its entry with the **highest sequence number**.',
      'Then output the surviving entries sorted alphabetically by key as `"key=value"` strings—with one crucial real-world RocksDB rule: if a key\'s winning value is `"__DEL__"`, **DROP** it when `is_bottommost` is `true` (safe to reclaim disk space!), but **KEEP** `"key=__DEL__"` when `is_bottommost` is `false` so older versions sitting in deeper levels stay masked!',
    ],
    examples: [
      'Input:  keys=["k1","k2","k1"], values=["v1","v2","__DEL__"], seqs=[5,6,12], is_bottommost=False\nOutput: ["k1=__DEL__", "k2=v2"]  (Must keep tombstone above Lmax to prevent zombie key resurrection!)',
      'Input:  Same input with is_bottommost=True\nOutput: ["k2=v2"]  (Bottommost compaction safely purges tombstone to reclaim SSD space!)',
    ],
    radarHints: [
      'Build a hash map `latest[key] = (seq, value)` in a single `O(N)` pass, replacing only when `seqs[i] > latest[key].seq`!',
      'Sort the unique keys alphabetically (`O(K log K)`) just like a real sorted RocksDB SSTable block.',
      'Skip emitting a key ONLY when `value == "__DEL__"` AND `is_bottommost` is `true` — otherwise emit `"key=value"`!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def compact_sstables(
    keys: list[str],
    values: list[str],
    seqs: list[int],
    is_bottommost: bool,
) -> list[str]:
    # Keep highest sequence number per key; drop "__DEL__" only when is_bottommost is True
    pass
`,
      javascript: `function compactSstables(keys, values, seqs, isBottommost) {
  // Keep highest sequence number per key; drop "__DEL__" only when isBottommost is true
  return [];
}
`,
      csharp: `using System;
using System.Collections.Generic;
using System.Linq;

public class Solution
{
    public string[] CompactSstables(string[] keys, string[] values, int[] seqs, bool isBottommost)
    {
        // Keep highest sequence number per key; drop "__DEL__" only when isBottommost is true
        return Array.Empty<string>();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public List<String> compactSstables(String[] keys, String[] values, int[] seqs, boolean isBottommost) {
        // Keep highest sequence number per key; drop "__DEL__" only when isBottommost is true
        return new ArrayList<>();
    }
}
`,
    },
    solutionCode: {
      python: `def compact_sstables(
    keys: list[str],
    values: list[str],
    seqs: list[int],
    is_bottommost: bool,
) -> list[str]:
    latest: dict[str, tuple[int, str]] = {}
    for k, v, s in zip(keys, values, seqs):
        if k not in latest or s > latest[k][0]:
            latest[k] = (s, v)

    out = []
    for k in sorted(latest.keys()):
        _, v = latest[k]
        if v == "__DEL__" and is_bottommost:
            continue
        out.append(f"{k}={v}")
    return out
`,
      javascript: `function compactSstables(keys, values, seqs, isBottommost) {
  const latest = new Map();
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i], v = values[i], s = seqs[i];
    if (!latest.has(k) || s > latest.get(k).seq) {
      latest.set(k, { seq: s, val: v });
    }
  }
  const sortedKeys = Array.from(latest.keys()).sort();
  const out = [];
  for (const k of sortedKeys) {
    const v = latest.get(k).val;
    if (v === "__DEL__" && isBottommost) continue;
    out.push(k + "=" + v);
  }
  return out;
}
`,
      csharp: `using System;
using System.Collections.Generic;
using System.Linq;

public class Solution
{
    public string[] CompactSstables(string[] keys, string[] values, int[] seqs, bool isBottommost)
    {
        var latest = new Dictionary<string, (int Seq, string Val)>();
        for (int i = 0; i < keys.Length; i++)
        {
            if (!latest.TryGetValue(keys[i], out var cur) || seqs[i] > cur.Seq)
            {
                latest[keys[i]] = (seqs[i], values[i]);
            }
        }
        var outList = new List<string>();
        foreach (var k in latest.Keys.OrderBy(x => x, StringComparer.Ordinal))
        {
            string v = latest[k].Val;
            if (v == "__DEL__" && isBottommost) continue;
            outList.Add($"{k}={v}");
        }
        return outList.ToArray();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public List<String> compactSstables(String[] keys, String[] values, int[] seqs, boolean isBottommost) {
        Map<String, Integer> bestSeq = new HashMap<>();
        Map<String, String> bestVal = new HashMap<>();
        for (int i = 0; i < keys.length; i++) {
            String k = keys[i];
            if (!bestSeq.containsKey(k) || seqs[i] > bestSeq.get(k)) {
                bestSeq.put(k, seqs[i]);
                bestVal.put(k, values[i]);
            }
        }
        List<String> sortedKeys = new ArrayList<>(bestVal.keySet());
        Collections.sort(sortedKeys);
        List<String> out = new ArrayList<>();
        for (String k : sortedKeys) {
            String v = bestVal.get(k);
            if ("__DEL__".equals(v) && isBottommost) continue;
            out.add(k + "=" + v);
        }
        return out;
    }
}
`,
    },
    tests: [
      {
        name: 'Deduplicates overwrites by highest sequence number and sorts keys',
        pyCheck: `compact_sstables(["user:2", "user:1", "user:2", "user:3"], ["bob_v1", "alice", "bob_v2", "carol"], [10, 11, 25, 14], True)`,
        jsCheck: `compactSstables(["user:2", "user:1", "user:2", "user:3"], ["bob_v1", "alice", "bob_v2", "carol"], [10, 11, 25, 14], true)`,
        csCheck: `new Solution().CompactSstables(new[] { "user:2", "user:1", "user:2", "user:3" }, new[] { "bob_v1", "alice", "bob_v2", "carol" }, new[] { 10, 11, 25, 14 }, true)`,
        javaCheck: `new Solution().compactSstables(new String[]{"user:2", "user:1", "user:2", "user:3"}, new String[]{"bob_v1", "alice", "bob_v2", "carol"}, new int[]{10, 11, 25, 14}, true)`,
        expected: ['user:1=alice', 'user:2=bob_v2', 'user:3=carol'],
      },
      {
        name: 'Mid-level compaction (is_bottommost=False) preserves tombstones',
        pyCheck: `compact_sstables(["k1", "k2", "k1"], ["v1", "v2", "__DEL__"], [5, 6, 12], False)`,
        jsCheck: `compactSstables(["k1", "k2", "k1"], ["v1", "v2", "__DEL__"], [5, 6, 12], false)`,
        csCheck: `new Solution().CompactSstables(new[] { "k1", "k2", "k1" }, new[] { "v1", "v2", "__DEL__" }, new[] { 5, 6, 12 }, false)`,
        javaCheck: `new Solution().compactSstables(new String[]{"k1", "k2", "k1"}, new String[]{"v1", "v2", "__DEL__"}, new int[]{5, 6, 12}, false)`,
        expected: ['k1=__DEL__', 'k2=v2'],
      },
      {
        name: 'Bottommost compaction (is_bottommost=True) purges tombstones cleanly',
        pyCheck: `compact_sstables(["k1", "k2", "k1"], ["v1", "v2", "__DEL__"], [5, 6, 12], True)`,
        jsCheck: `compactSstables(["k1", "k2", "k1"], ["v1", "v2", "__DEL__"], [5, 6, 12], true)`,
        csCheck: `new Solution().CompactSstables(new[] { "k1", "k2", "k1" }, new[] { "v1", "v2", "__DEL__" }, new[] { 5, 6, 12 }, true)`,
        javaCheck: `new Solution().compactSstables(new String[]{"k1", "k2", "k1"}, new String[]{"v1", "v2", "__DEL__"}, new int[]{5, 6, 12}, true)`,
        expected: ['k2=v2'],
      },
      {
        name: 'Re-insert after delete (higher seq) resurrects key cleanly',
        pyCheck: `compact_sstables(["session", "session", "session"], ["old", "__DEL__", "fresh"], [1, 4, 9], True)`,
        jsCheck: `compactSstables(["session", "session", "session"], ["old", "__DEL__", "fresh"], [1, 4, 9], true)`,
        csCheck: `new Solution().CompactSstables(new[] { "session", "session", "session" }, new[] { "old", "__DEL__", "fresh" }, new[] { 1, 4, 9 }, true)`,
        javaCheck: `new Solution().compactSstables(new String[]{"session", "session", "session"}, new String[]{"old", "__DEL__", "fresh"}, new int[]{1, 4, 9}, true)`,
        expected: ['session=fresh'],
      },
    ],
  },

  {
    id: 'db-neo4j-graph-traversal',
    episode: 'Ep. 69',
    youtubeVideoId: 'y8YtRe069tM',
    track: 'Databases',
    sectorCode: 'SECTOR 06 // GRAPH DATABASES',
    title: 'Mini-Neo4j: Typed Relationship Multi-Hop Path Finder',
    difficulty: 'Medium',
    xp: 175,
    summary:
      'Traverse a Neo4j-style Labeled Property Graph via direct adjacency pointers filtering by allowed relationship types within a max-hop budget.',
    description: [
      'Graph databases like **Neo4j** store typed, directed relationships directly attached to each node (**Index-Free Adjacency**), turning fraud-ring queries like `MATCH p = shortestPath((a)-[:SENT_MONEY|SHARES_CARD*..4]->(b))` into blazing `O(1)`-per-hop pointer chases instead of expensive SQL `JOIN`s.',
      'Given parallel arrays `edge_from`, `edge_to`, and `edge_type` representing directed labeled relationships, implement `find_typed_distance(edge_from, edge_to, edge_type, allowed_types, start, target, max_hops)`.',
      'Return the **minimum number of directed hops** (`<= max_hops`) from `start` to `target` using ONLY edges whose `edge_type[i]` is inside `allowed_types`. Return `0` if `start == target`, and `-1` if `target` is unreachable within `max_hops` (be sure to guard against cycles!).',
    ],
    examples: [
      'Input:  edges=[A-(VIEWED)->D, A-(SENT_MONEY)->B, B-(SHARES_CARD)->C, C-(SENT_MONEY)->D], allowed=["SENT_MONEY","SHARES_CARD"], start="A", target="D", max_hops=4\nOutput: 3  (Ignores VIEWED shortcut -> traverses A -> B -> C -> D in 3 hops!)',
      'Input:  Same graph with max_hops=2\nOutput: -1  (3-hop path exceeds depth budget!)',
    ],
    radarHints: [
      'Convert `allowed_types` into a hash set and build an adjacency list `adj[u]` containing ONLY outgoing edges whose relationship type is allowed — mirroring Neo4j\'s per-type relationship chains!',
      'Handle `start == target` immediately (`return 0`), then run Breadth-First Search (BFS) storing `(node, hops)` with a `visited` set so graph cycles never loop infinitely!',
      'Only expand neighbors when `hops < max_hops` so you strictly enforce the multi-hop traversal ceiling.',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `from collections import defaultdict, deque

def find_typed_distance(
    edge_from: list[str],
    edge_to: list[str],
    edge_type: list[str],
    allowed_types: list[str],
    start: str,
    target: str,
    max_hops: int,
) -> int:
    # Build typed adjacency list and run bounded BFS from start to target
    pass
`,
      javascript: `function findTypedDistance(edgeFrom, edgeTo, edgeType, allowedTypes, start, target, maxHops) {
  // Build typed adjacency list and run bounded BFS from start to target
  return -1;
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public int FindTypedDistance(
        string[] edgeFrom,
        string[] edgeTo,
        string[] edgeType,
        string[] allowedTypes,
        string start,
        string target,
        int maxHops)
    {
        // Build typed adjacency list and run bounded BFS from start to target
        return -1;
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int findTypedDistance(
        String[] edgeFrom,
        String[] edgeTo,
        String[] edgeType,
        String[] allowedTypes,
        String start,
        String target,
        int maxHops
    ) {
        // Build typed adjacency list and run bounded BFS from start to target
        return -1;
    }
}
`,
    },
    solutionCode: {
      python: `from collections import defaultdict, deque

def find_typed_distance(
    edge_from: list[str],
    edge_to: list[str],
    edge_type: list[str],
    allowed_types: list[str],
    start: str,
    target: str,
    max_hops: int,
) -> int:
    if start == target:
        return 0
    allowed = set(allowed_types)
    adj: dict[str, list[str]] = defaultdict(list)
    for u, v, t in zip(edge_from, edge_to, edge_type):
        if t in allowed:
            adj[u].append(v)

    visited = {start}
    q = deque([(start, 0)])
    while q:
        cur, hops = q.popleft()
        if hops >= max_hops:
            continue
        for nxt in adj.get(cur, []):
            if nxt == target:
                return hops + 1
            if nxt not in visited:
                visited.add(nxt)
                q.append((nxt, hops + 1))
    return -1
`,
      javascript: `function findTypedDistance(edgeFrom, edgeTo, edgeType, allowedTypes, start, target, maxHops) {
  if (start === target) return 0;
  const allowed = new Set(allowedTypes);
  const adj = new Map();
  for (let i = 0; i < edgeFrom.length; i++) {
    if (!allowed.has(edgeType[i])) continue;
    if (!adj.has(edgeFrom[i])) adj.set(edgeFrom[i], []);
    adj.get(edgeFrom[i]).push(edgeTo[i]);
  }
  const visited = new Set([start]);
  const queue = [[start, 0]];
  let head = 0;
  while (head < queue.length) {
    const [cur, hops] = queue[head++];
    if (hops >= maxHops) continue;
    for (const nxt of adj.get(cur) || []) {
      if (nxt === target) return hops + 1;
      if (!visited.has(nxt)) {
        visited.add(nxt);
        queue.push([nxt, hops + 1]);
      }
    }
  }
  return -1;
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public int FindTypedDistance(
        string[] edgeFrom,
        string[] edgeTo,
        string[] edgeType,
        string[] allowedTypes,
        string start,
        string target,
        int maxHops)
    {
        if (start == target) return 0;
        var allowed = new HashSet<string>(allowedTypes);
        var adj = new Dictionary<string, List<string>>();
        for (int i = 0; i < edgeFrom.Length; i++)
        {
            if (!allowed.Contains(edgeType[i])) continue;
            if (!adj.TryGetValue(edgeFrom[i], out var list))
            {
                list = new List<string>();
                adj[edgeFrom[i]] = list;
            }
            list.Add(edgeTo[i]);
        }

        var visited = new HashSet<string> { start };
        var q = new Queue<(string Node, int Hops)>();
        q.Enqueue((start, 0));
        while (q.Count > 0)
        {
            var (cur, hops) = q.Dequeue();
            if (hops >= maxHops || !adj.TryGetValue(cur, out var nbrs)) continue;
            foreach (var nxt in nbrs)
            {
                if (nxt == target) return hops + 1;
                if (visited.Add(nxt)) q.Enqueue((nxt, hops + 1));
            }
        }
        return -1;
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int findTypedDistance(
        String[] edgeFrom,
        String[] edgeTo,
        String[] edgeType,
        String[] allowedTypes,
        String start,
        String target,
        int maxHops
    ) {
        if (start.equals(target)) return 0;
        Set<String> allowed = new HashSet<>(Arrays.asList(allowedTypes));
        Map<String, List<String>> adj = new HashMap<>();
        for (int i = 0; i < edgeFrom.length; i++) {
            if (!allowed.contains(edgeType[i])) continue;
            adj.computeIfAbsent(edgeFrom[i], k -> new ArrayList<>()).add(edgeTo[i]);
        }

        Set<String> visited = new HashSet<>();
        visited.add(start);
        ArrayDeque<String> qNodes = new ArrayDeque<>();
        ArrayDeque<Integer> qHops = new ArrayDeque<>();
        qNodes.add(start);
        qHops.add(0);

        while (!qNodes.isEmpty()) {
            String cur = qNodes.poll();
            int hops = qHops.poll();
            if (hops >= maxHops) continue;
            for (String nxt : adj.getOrDefault(cur, Collections.emptyList())) {
                if (nxt.equals(target)) return hops + 1;
                if (visited.add(nxt)) {
                    qNodes.add(nxt);
                    qHops.add(hops + 1);
                }
            }
        }
        return -1;
    }
}
`,
    },
    tests: [
      {
        name: 'Finds 3-hop fraud-ring path while ignoring disallowed VIEWED shortcut',
        pyCheck: `find_typed_distance(["A", "A", "B", "C", "D"], ["D", "B", "C", "D", "E"], ["VIEWED", "SENT_MONEY", "SHARES_CARD", "SENT_MONEY", "SENT_MONEY"], ["SENT_MONEY", "SHARES_CARD"], "A", "D", 4)`,
        jsCheck: `findTypedDistance(["A", "A", "B", "C", "D"], ["D", "B", "C", "D", "E"], ["VIEWED", "SENT_MONEY", "SHARES_CARD", "SENT_MONEY", "SENT_MONEY"], ["SENT_MONEY", "SHARES_CARD"], "A", "D", 4)`,
        csCheck: `new Solution().FindTypedDistance(new[] { "A", "A", "B", "C", "D" }, new[] { "D", "B", "C", "D", "E" }, new[] { "VIEWED", "SENT_MONEY", "SHARES_CARD", "SENT_MONEY", "SENT_MONEY" }, new[] { "SENT_MONEY", "SHARES_CARD" }, "A", "D", 4)`,
        javaCheck: `new Solution().findTypedDistance(new String[]{"A", "A", "B", "C", "D"}, new String[]{"D", "B", "C", "D", "E"}, new String[]{"VIEWED", "SENT_MONEY", "SHARES_CARD", "SENT_MONEY", "SENT_MONEY"}, new String[]{"SENT_MONEY", "SHARES_CARD"}, "A", "D", 4)`,
        expected: 3,
      },
      {
        name: 'Returns -1 when shortest valid path exceeds max_hops ceiling',
        pyCheck: `find_typed_distance(["A", "A", "B", "C", "D"], ["D", "B", "C", "D", "E"], ["VIEWED", "SENT_MONEY", "SHARES_CARD", "SENT_MONEY", "SENT_MONEY"], ["SENT_MONEY", "SHARES_CARD"], "A", "D", 2)`,
        jsCheck: `findTypedDistance(["A", "A", "B", "C", "D"], ["D", "B", "C", "D", "E"], ["VIEWED", "SENT_MONEY", "SHARES_CARD", "SENT_MONEY", "SENT_MONEY"], ["SENT_MONEY", "SHARES_CARD"], "A", "D", 2)`,
        csCheck: `new Solution().FindTypedDistance(new[] { "A", "A", "B", "C", "D" }, new[] { "D", "B", "C", "D", "E" }, new[] { "VIEWED", "SENT_MONEY", "SHARES_CARD", "SENT_MONEY", "SENT_MONEY" }, new[] { "SENT_MONEY", "SHARES_CARD" }, "A", "D", 2)`,
        javaCheck: `new Solution().findTypedDistance(new String[]{"A", "A", "B", "C", "D"}, new String[]{"D", "B", "C", "D", "E"}, new String[]{"VIEWED", "SENT_MONEY", "SHARES_CARD", "SENT_MONEY", "SENT_MONEY"}, new String[]{"SENT_MONEY", "SHARES_CARD"}, "A", "D", 2)`,
        expected: -1,
      },
      {
        name: 'Safely handles cyclic graph without infinite loop when target unreachable',
        pyCheck: `find_typed_distance(["u1", "u2", "u3"], ["u2", "u3", "u1"], ["FOLLOWS", "FOLLOWS", "FOLLOWS"], ["FOLLOWS"], "u1", "u9", 5)`,
        jsCheck: `findTypedDistance(["u1", "u2", "u3"], ["u2", "u3", "u1"], ["FOLLOWS", "FOLLOWS", "FOLLOWS"], ["FOLLOWS"], "u1", "u9", 5)`,
        csCheck: `new Solution().FindTypedDistance(new[] { "u1", "u2", "u3" }, new[] { "u2", "u3", "u1" }, new[] { "FOLLOWS", "FOLLOWS", "FOLLOWS" }, new[] { "FOLLOWS" }, "u1", "u9", 5)`,
        javaCheck: `new Solution().findTypedDistance(new String[]{"u1", "u2", "u3"}, new String[]{"u2", "u3", "u1"}, new String[]{"FOLLOWS", "FOLLOWS", "FOLLOWS"}, new String[]{"FOLLOWS"}, "u1", "u9", 5)`,
        expected: -1,
      },
      {
        name: 'Zero-hop self match returns 0 immediately',
        pyCheck: `find_typed_distance(["x"], ["y"], ["KNOWS"], ["KNOWS"], "x", "x", 3)`,
        jsCheck: `findTypedDistance(["x"], ["y"], ["KNOWS"], ["KNOWS"], "x", "x", 3)`,
        csCheck: `new Solution().FindTypedDistance(new[] { "x" }, new[] { "y" }, new[] { "KNOWS" }, new[] { "KNOWS" }, "x", "x", 3)`,
        javaCheck: `new Solution().findTypedDistance(new String[]{"x"}, new String[]{"y"}, new String[]{"KNOWS"}, new String[]{"KNOWS"}, "x", "x", 3)`,
        expected: 0,
      },
    ],
  },

  {
    id: 'db-redis-ttl-lru-cache',
    episode: 'Ep. 70',
    youtubeVideoId: '9qf39aPA2DU',
    track: 'Databases',
    sectorCode: 'SECTOR 06 // IN-MEMORY ENGINES (REDIS)',
    title: 'Mini-Redis: Lazy TTL Expiry & LRU Eviction Engine',
    difficulty: 'Medium',
    xp: 180,
    summary:
      'Build a single-threaded Redis-style in-memory key-value engine supporting SET with TTL, lazy expiration on GET/TTL, expired-first reclamation, and LRU eviction.',
    description: [
      'Redis processes over **100,000+ commands/sec** on a single event-loop thread by storing everything in RAM with two signature memory-management mechanisms: **Lazy TTL Expiration** (checking timestamps on read) and **`maxmemory` LRU Eviction** (reclaiming the coldest live key when RAM fills up).',
      'Implement `redis_simulate(ops, keys, vals, ttls, times, capacity)` over a chronological stream of commands (`"SET"`, `"GET"`, `"TTL"`) at integer timestamps `times[i]`. For `"SET"`, if `ttls[i] > 0`, the key expires at `expires_at = times[i] + ttls[i]` (expired whenever `now >= expires_at`); if `ttls[i] == 0`, the key is persistent (no expiry).',
      'Return a list of string results for every `"GET"` and `"TTL"` command: `"GET"` lazily deletes expired keys and returns `"-1"` if missing/expired, else refreshes recency (MRU) and returns the stored value. `"TTL"` returns `"-2"` if missing/expired (lazily deleting expired keys), `"-1"` if persistent, or `str(expires_at - now)`. On `"SET"` of a new key when at `capacity`, **first purge any expired keys at `now`**, and only if STILL at `capacity` evict the Least Recently Used live key!',
    ],
    examples: [
      'Input:  SET session:1 alice ttl=10 @ t=0 -> TTL @ t=4 -> GET @ t=9 -> GET @ t=10 -> TTL @ t=12\nOutput: ["6", "alice", "-1", "-2"]  (Lazily expires at t=10!)',
      'Input:  cap=2: SET k1 hot ttl=0 @ t=0 -> SET k2 temp ttl=5 @ t=0 -> SET k3 fresh ttl=0 @ t=6 -> GET k1,k2,k3 @ t=7\nOutput: ["hot", "-1", "fresh"]  (Purges expired k2 before evicting live k1!)',
    ],
    radarHints: [
      'Use an insertion-ordered hash map (`OrderedDict` in Python, `Map` in JS, `LinkedHashMap` in Java, or `Dictionary` + `LinkedList` in C#) storing `(value, expires_at)` with `expires_at = -1` for persistent keys.',
      'Write a helper to test expiration (`expires_at != -1 and now >= expires_at`). On `GET` and `TTL`, lazily delete expired keys before returning `"-1"` or `"-2"`.',
      'On `SET` of a new key when `len(store) == capacity`, sweep out expired keys at `now` first! Only pop the LRU front entry if the store is still full.',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `from collections import OrderedDict

def redis_simulate(
    ops: list[str],
    keys: list[str],
    vals: list[str],
    ttls: list[int],
    times: list[int],
    capacity: int,
) -> list[str]:
    # Implement SET (with TTL + expired-first LRU eviction), GET, and TTL
    pass
`,
      javascript: `function redisSimulate(ops, keys, vals, ttls, times, capacity) {
  // Implement SET (with TTL + expired-first LRU eviction), GET, and TTL
  return [];
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public string[] RedisSimulate(
        string[] ops,
        string[] keys,
        string[] vals,
        int[] ttls,
        int[] times,
        int capacity)
    {
        // Implement SET (with TTL + expired-first LRU eviction), GET, and TTL
        return Array.Empty<string>();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public List<String> redisSimulate(
        String[] ops,
        String[] keys,
        String[] vals,
        int[] ttls,
        int[] times,
        int capacity
    ) {
        // Implement SET (with TTL + expired-first LRU eviction), GET, and TTL
        return new ArrayList<>();
    }
}
`,
    },
    solutionCode: {
      python: `from collections import OrderedDict

def redis_simulate(
    ops: list[str],
    keys: list[str],
    vals: list[str],
    ttls: list[int],
    times: list[int],
    capacity: int,
) -> list[str]:
    store: OrderedDict[str, tuple[str, int]] = OrderedDict()
    out: list[str] = []

    for op, k, v, ttl, now in zip(ops, keys, vals, ttls, times):
        if op == "GET":
            if k not in store:
                out.append("-1")
            else:
                val, exp = store[k]
                if exp != -1 and now >= exp:
                    del store[k]
                    out.append("-1")
                else:
                    store.move_to_end(k)
                    out.append(val)
        elif op == "TTL":
            if k not in store:
                out.append("-2")
            else:
                _, exp = store[k]
                if exp != -1 and now >= exp:
                    del store[k]
                    out.append("-2")
                elif exp == -1:
                    out.append("-1")
                else:
                    out.append(str(exp - now))
        elif op == "SET":
            exp = now + ttl if ttl > 0 else -1
            if k in store:
                store[k] = (v, exp)
                store.move_to_end(k)
            else:
                if len(store) >= capacity:
                    expired = [ek for ek, (_, e) in store.items() if e != -1 and now >= e]
                    for ek in expired:
                        del store[ek]
                if len(store) >= capacity:
                    store.popitem(last=False)
                store[k] = (v, exp)
    return out
`,
      javascript: `function redisSimulate(ops, keys, vals, ttls, times, capacity) {
  const store = new Map();
  const out = [];

  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    const k = keys[i];
    const v = vals[i];
    const ttl = ttls[i];
    const now = times[i];

    if (op === "GET") {
      if (!store.has(k)) {
        out.push("-1");
      } else {
        const entry = store.get(k);
        if (entry.exp !== -1 && now >= entry.exp) {
          store.delete(k);
          out.push("-1");
        } else {
          store.delete(k);
          store.set(k, entry);
          out.push(entry.val);
        }
      }
    } else if (op === "TTL") {
      if (!store.has(k)) {
        out.push("-2");
      } else {
        const entry = store.get(k);
        if (entry.exp !== -1 && now >= entry.exp) {
          store.delete(k);
          out.push("-2");
        } else if (entry.exp === -1) {
          out.push("-1");
        } else {
          out.push(String(entry.exp - now));
        }
      }
    } else if (op === "SET") {
      const exp = ttl > 0 ? now + ttl : -1;
      if (store.has(k)) {
        store.delete(k);
        store.set(k, { val: v, exp });
      } else {
        if (store.size >= capacity) {
          for (const [ek, entry] of Array.from(store.entries())) {
            if (entry.exp !== -1 && now >= entry.exp) store.delete(ek);
          }
        }
        if (store.size >= capacity) {
          const oldestKey = store.keys().next().value;
          store.delete(oldestKey);
        }
        store.set(k, { val: v, exp });
      }
    }
  }
  return out;
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public string[] RedisSimulate(
        string[] ops,
        string[] keys,
        string[] vals,
        int[] ttls,
        int[] times,
        int capacity)
    {
        var map = new Dictionary<string, (string Val, int Exp, LinkedListNode<string> Node)>();
        var order = new LinkedList<string>();
        var outList = new List<string>();

        for (int i = 0; i < ops.Length; i++)
        {
            string op = ops[i];
            string k = keys[i];
            string v = vals[i];
            int ttl = ttls[i];
            int now = times[i];

            if (op == "GET")
            {
                if (!map.TryGetValue(k, out var entry))
                {
                    outList.Add("-1");
                }
                else if (entry.Exp != -1 && now >= entry.Exp)
                {
                    order.Remove(entry.Node);
                    map.Remove(k);
                    outList.Add("-1");
                }
                else
                {
                    order.Remove(entry.Node);
                    order.AddLast(entry.Node);
                    outList.Add(entry.Val);
                }
            }
            else if (op == "TTL")
            {
                if (!map.TryGetValue(k, out var entry))
                {
                    outList.Add("-2");
                }
                else if (entry.Exp != -1 && now >= entry.Exp)
                {
                    order.Remove(entry.Node);
                    map.Remove(k);
                    outList.Add("-2");
                }
                else if (entry.Exp == -1)
                {
                    outList.Add("-1");
                }
                else
                {
                    outList.Add((entry.Exp - now).ToString());
                }
            }
            else if (op == "SET")
            {
                int exp = ttl > 0 ? now + ttl : -1;
                if (map.TryGetValue(k, out var existing))
                {
                    order.Remove(existing.Node);
                    order.AddLast(existing.Node);
                    map[k] = (v, exp, existing.Node);
                }
                else
                {
                    if (map.Count >= capacity)
                    {
                        var expired = new List<string>();
                        foreach (var kv in map)
                        {
                            if (kv.Value.Exp != -1 && now >= kv.Value.Exp) expired.Add(kv.Key);
                        }
                        foreach (var ek in expired)
                        {
                            order.Remove(map[ek].Node);
                            map.Remove(ek);
                        }
                    }
                    if (map.Count >= capacity && order.First != null)
                    {
                        string oldest = order.First.Value;
                        order.RemoveFirst();
                        map.Remove(oldest);
                    }
                    var node = order.AddLast(k);
                    map[k] = (v, exp, node);
                }
            }
        }
        return outList.ToArray();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    private static class Entry {
        String val;
        int exp;
        Entry(String val, int exp) { this.val = val; this.exp = exp; }
    }

    public List<String> redisSimulate(
        String[] ops,
        String[] keys,
        String[] vals,
        int[] ttls,
        int[] times,
        int capacity
    ) {
        LinkedHashMap<String, Entry> store = new LinkedHashMap<>();
        List<String> out = new ArrayList<>();

        for (int i = 0; i < ops.length; i++) {
            String op = ops[i];
            String k = keys[i];
            String v = vals[i];
            int ttl = ttls[i];
            int now = times[i];

            if (op.equals("GET")) {
                Entry e = store.get(k);
                if (e == null) {
                    out.add("-1");
                } else if (e.exp != -1 && now >= e.exp) {
                    store.remove(k);
                    out.add("-1");
                } else {
                    store.remove(k);
                    store.put(k, e);
                    out.add(e.val);
                }
            } else if (op.equals("TTL")) {
                Entry e = store.get(k);
                if (e == null) {
                    out.add("-2");
                } else if (e.exp != -1 && now >= e.exp) {
                    store.remove(k);
                    out.add("-2");
                } else if (e.exp == -1) {
                    out.add("-1");
                } else {
                    out.add(String.valueOf(e.exp - now));
                }
            } else if (op.equals("SET")) {
                int exp = ttl > 0 ? now + ttl : -1;
                if (store.containsKey(k)) {
                    store.remove(k);
                    store.put(k, new Entry(v, exp));
                } else {
                    if (store.size() >= capacity) {
                        List<String> expired = new ArrayList<>();
                        for (Map.Entry<String, Entry> me : store.entrySet()) {
                            if (me.getValue().exp != -1 && now >= me.getValue().exp) {
                                expired.add(me.getKey());
                            }
                        }
                        for (String ek : expired) store.remove(ek);
                    }
                    if (store.size() >= capacity) {
                        String oldest = store.keySet().iterator().next();
                        store.remove(oldest);
                    }
                    store.put(k, new Entry(v, exp));
                }
            }
        }
        return out;
    }
}
`,
    },
    tests: [
      {
        name: 'Lazy TTL expiry deletes key at exact deadline and returns -1 / -2',
        pyCheck: `redis_simulate(["SET", "TTL", "GET", "GET", "TTL"], ["s1", "s1", "s1", "s1", "s1"], ["alice", "", "", "", ""], [10, 0, 0, 0, 0], [0, 4, 9, 10, 12], 3)`,
        jsCheck: `redisSimulate(["SET", "TTL", "GET", "GET", "TTL"], ["s1", "s1", "s1", "s1", "s1"], ["alice", "", "", "", ""], [10, 0, 0, 0, 0], [0, 4, 9, 10, 12], 3)`,
        csCheck: `new Solution().RedisSimulate(new[] { "SET", "TTL", "GET", "GET", "TTL" }, new[] { "s1", "s1", "s1", "s1", "s1" }, new[] { "alice", "", "", "", "" }, new[] { 10, 0, 0, 0, 0 }, new[] { 0, 4, 9, 10, 12 }, 3)`,
        javaCheck: `new Solution().redisSimulate(new String[]{"SET", "TTL", "GET", "GET", "TTL"}, new String[]{"s1", "s1", "s1", "s1", "s1"}, new String[]{"alice", "", "", "", ""}, new int[]{10, 0, 0, 0, 0}, new int[]{0, 4, 9, 10, 12}, 3)`,
        expected: ['6', 'alice', '-1', '-2'],
      },
      {
        name: 'LRU eviction respects GET recency refresh and persistent TTL = -1',
        pyCheck: `redis_simulate(["SET", "SET", "GET", "SET", "GET", "GET", "TTL"], ["a", "b", "a", "c", "b", "a", "c"], ["100", "200", "", "300", "", "", ""], [0, 0, 0, 0, 0, 0, 0], [0, 1, 2, 3, 4, 5, 6], 2)`,
        jsCheck: `redisSimulate(["SET", "SET", "GET", "SET", "GET", "GET", "TTL"], ["a", "b", "a", "c", "b", "a", "c"], ["100", "200", "", "300", "", "", ""], [0, 0, 0, 0, 0, 0, 0], [0, 1, 2, 3, 4, 5, 6], 2)`,
        csCheck: `new Solution().RedisSimulate(new[] { "SET", "SET", "GET", "SET", "GET", "GET", "TTL" }, new[] { "a", "b", "a", "c", "b", "a", "c" }, new[] { "100", "200", "", "300", "", "", "" }, new[] { 0, 0, 0, 0, 0, 0, 0 }, new[] { 0, 1, 2, 3, 4, 5, 6 }, 2)`,
        javaCheck: `new Solution().redisSimulate(new String[]{"SET", "SET", "GET", "SET", "GET", "GET", "TTL"}, new String[]{"a", "b", "a", "c", "b", "a", "c"}, new String[]{"100", "200", "", "300", "", "", ""}, new int[]{0, 0, 0, 0, 0, 0, 0}, new int[]{0, 1, 2, 3, 4, 5, 6}, 2)`,
        expected: ['100', '-1', '100', '-1'],
      },
      {
        name: 'Purges expired keys first on SET before evicting live keys',
        pyCheck: `redis_simulate(["SET", "SET", "SET", "GET", "GET", "GET"], ["k1", "k2", "k3", "k1", "k2", "k3"], ["hot", "temp", "fresh", "", "", ""], [0, 5, 0, 0, 0, 0], [0, 0, 6, 7, 7, 7], 2)`,
        jsCheck: `redisSimulate(["SET", "SET", "SET", "GET", "GET", "GET"], ["k1", "k2", "k3", "k1", "k2", "k3"], ["hot", "temp", "fresh", "", "", ""], [0, 5, 0, 0, 0, 0], [0, 0, 6, 7, 7, 7], 2)`,
        csCheck: `new Solution().RedisSimulate(new[] { "SET", "SET", "SET", "GET", "GET", "GET" }, new[] { "k1", "k2", "k3", "k1", "k2", "k3" }, new[] { "hot", "temp", "fresh", "", "", "" }, new[] { 0, 5, 0, 0, 0, 0 }, new[] { 0, 0, 6, 7, 7, 7 }, 2)`,
        javaCheck: `new Solution().redisSimulate(new String[]{"SET", "SET", "SET", "GET", "GET", "GET"}, new String[]{"k1", "k2", "k3", "k1", "k2", "k3"}, new String[]{"hot", "temp", "fresh", "", "", ""}, new int[]{0, 5, 0, 0, 0, 0}, new int[]{0, 0, 6, 7, 7, 7}, 2)`,
        expected: ['hot', '-1', 'fresh'],
      },
      {
        name: 'Overwriting an existing key refreshes both its TTL and MRU order',
        pyCheck: `redis_simulate(["SET", "SET", "SET", "SET", "GET", "GET", "TTL"], ["x", "y", "x", "z", "y", "x", "x"], ["v1", "v2", "v1_new", "v3", "", "", ""], [5, 0, 20, 0, 0, 0, 0], [0, 1, 2, 3, 4, 10, 10], 2)`,
        jsCheck: `redisSimulate(["SET", "SET", "SET", "SET", "GET", "GET", "TTL"], ["x", "y", "x", "z", "y", "x", "x"], ["v1", "v2", "v1_new", "v3", "", "", ""], [5, 0, 20, 0, 0, 0, 0], [0, 1, 2, 3, 4, 10, 10], 2)`,
        csCheck: `new Solution().RedisSimulate(new[] { "SET", "SET", "SET", "SET", "GET", "GET", "TTL" }, new[] { "x", "y", "x", "z", "y", "x", "x" }, new[] { "v1", "v2", "v1_new", "v3", "", "", "" }, new[] { 5, 0, 20, 0, 0, 0, 0 }, new[] { 0, 1, 2, 3, 4, 10, 10 }, 2)`,
        javaCheck: `new Solution().redisSimulate(new String[]{"SET", "SET", "SET", "SET", "GET", "GET", "TTL"}, new String[]{"x", "y", "x", "z", "y", "x", "x"}, new String[]{"v1", "v2", "v1_new", "v3", "", "", ""}, new int[]{5, 0, 20, 0, 0, 0, 0}, new int[]{0, 1, 2, 3, 4, 10, 10}, 2)`,
        expected: ['-1', 'v1_new', '12'],
      },
    ],
  },

  {
    id: 'db-olap-columnar-zone-map',
    episode: 'Ep. 71',
    youtubeVideoId: 'Lh1v_yAA-bc',
    track: 'Databases',
    sectorCode: 'SECTOR 06 // COLUMNAR OLAP (CLICKHOUSE & PARQUET)',
    title: 'Mini-ClickHouse: Columnar Zone-Map Granule Pruning Engine',
    difficulty: 'Medium',
    xp: 185,
    summary:
      'Execute analytical SUM queries over columnar arrays using Parquet/ClickHouse min/max Zone Maps to skip entire granules before scanning.',
    description: [
      'Columnar OLAP engines like **ClickHouse**, **Apache Parquet**, and **DuckDB** scan a billion rows in milliseconds by dividing columns into fixed-size **Granules / Row Groups** (`granule_size` rows each) and storing tiny **Min/Max Zone Maps** (`g_min_ts[g]`, `g_max_ts[g]`) in RAM or file footers.',
      'Implement `olap_zone_scan(ts, regions, amounts, granule_size, g_min_ts, g_max_ts, q_min, q_max, target_region)` to evaluate `SELECT SUM(amount) FROM events WHERE ts BETWEEN q_min AND q_max AND region = target_region`.',
      'For each granule `g` (covering row indices `[g * granule_size, min(n, (g + 1) * granule_size))`), **PRUNE (skip completely)** the granule if its min/max timestamp range `[g_min_ts[g], g_max_ts[g]]` cannot overlap `[q_min, q_max]`. Only scan rows inside surviving granules! Return `[total_sum, rows_scanned]` where `rows_scanned` is the total number of rows across all non-pruned granules.',
    ],
    examples: [
      'Input:  3 granules (size 3) with min/max [10..15], [20..28], [50..60]; query ts=[22..30], region="US"\nOutput: [400, 3]  (Prunes Granules 0 and 2 completely — scans ONLY 3 of 9 rows!)',
      'Input:  Same 9 rows with query ts=[100..200]\nOutput: [0, 0]  (100% of granules pruned via Zone-Map metadata!)',
    ],
    radarHints: [
      'Two closed intervals `[g_min, g_max]` and `[q_min, q_max]` do NOT overlap whenever `g_max < q_min` or `g_min > q_max` — skip that granule immediately!',
      'For surviving granules, compute `start = g * granule_size` and `end = min(len(ts), start + granule_size)` (to handle a shorter final granule safely).',
      'Add `end - start` to `rows_scanned`, then loop `i` from `start` to `end - 1` accumulating `amounts[i]` whenever `q_min <= ts[i] <= q_max` and `regions[i] == target_region`.',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def olap_zone_scan(
    ts: list[int],
    regions: list[str],
    amounts: list[int],
    granule_size: int,
    g_min_ts: list[int],
    g_max_ts: list[int],
    q_min: int,
    q_max: int,
    target_region: str,
) -> list[int]:
    # Prune granules via [g_min_ts[g], g_max_ts[g]] and return [total_sum, rows_scanned]
    pass
`,
      javascript: `function olapZoneScan(ts, regions, amounts, granuleSize, gMinTs, gMaxTs, qMin, qMax, targetRegion) {
  // Prune granules via [gMinTs[g], gMaxTs[g]] and return [totalSum, rowsScanned]
  return [0, 0];
}
`,
      csharp: `using System;

public class Solution
{
    public int[] OlapZoneScan(
        int[] ts,
        string[] regions,
        int[] amounts,
        int granuleSize,
        int[] gMinTs,
        int[] gMaxTs,
        int qMin,
        int qMax,
        string targetRegion)
    {
        // Prune granules via [gMinTs[g], gMaxTs[g]] and return new[] { totalSum, rowsScanned }
        return new[] { 0, 0 };
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public List<Integer> olapZoneScan(
        int[] ts,
        String[] regions,
        int[] amounts,
        int granuleSize,
        int[] gMinTs,
        int[] gMaxTs,
        int qMin,
        int qMax,
        String targetRegion
    ) {
        // Prune granules via [gMinTs[g], gMaxTs[g]] and return Arrays.asList(totalSum, rowsScanned)
        return Arrays.asList(0, 0);
    }
}
`,
    },
    solutionCode: {
      python: `def olap_zone_scan(
    ts: list[int],
    regions: list[str],
    amounts: list[int],
    granule_size: int,
    g_min_ts: list[int],
    g_max_ts: list[int],
    q_min: int,
    q_max: int,
    target_region: str,
) -> list[int]:
    n = len(ts)
    total_sum = 0
    rows_scanned = 0
    for g in range(len(g_min_ts)):
        if g_max_ts[g] < q_min or g_min_ts[g] > q_max:
            continue
        start = g * granule_size
        end = min(n, start + granule_size)
        rows_scanned += end - start
        for i in range(start, end):
            if q_min <= ts[i] <= q_max and regions[i] == target_region:
                total_sum += amounts[i]
    return [total_sum, rows_scanned]
`,
      javascript: `function olapZoneScan(ts, regions, amounts, granuleSize, gMinTs, gMaxTs, qMin, qMax, targetRegion) {
  const n = ts.length;
  let totalSum = 0;
  let rowsScanned = 0;
  for (let g = 0; g < gMinTs.length; g++) {
    if (gMaxTs[g] < qMin || gMinTs[g] > qMax) continue;
    const start = g * granuleSize;
    const end = Math.min(n, start + granuleSize);
    rowsScanned += end - start;
    for (let i = start; i < end; i++) {
      if (ts[i] >= qMin && ts[i] <= qMax && regions[i] === targetRegion) {
        totalSum += amounts[i];
      }
    }
  }
  return [totalSum, rowsScanned];
}
`,
      csharp: `using System;

public class Solution
{
    public int[] OlapZoneScan(
        int[] ts,
        string[] regions,
        int[] amounts,
        int granuleSize,
        int[] gMinTs,
        int[] gMaxTs,
        int qMin,
        int qMax,
        string targetRegion)
    {
        int n = ts.Length;
        int totalSum = 0;
        int rowsScanned = 0;
        for (int g = 0; g < gMinTs.Length; g++)
        {
            if (gMaxTs[g] < qMin || gMinTs[g] > qMax) continue;
            int start = g * granuleSize;
            int end = Math.Min(n, start + granuleSize);
            rowsScanned += end - start;
            for (int i = start; i < end; i++)
            {
                if (ts[i] >= qMin && ts[i] <= qMax && regions[i] == targetRegion)
                {
                    totalSum += amounts[i];
                }
            }
        }
        return new[] { totalSum, rowsScanned };
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public List<Integer> olapZoneScan(
        int[] ts,
        String[] regions,
        int[] amounts,
        int granuleSize,
        int[] gMinTs,
        int[] gMaxTs,
        int qMin,
        int qMax,
        String targetRegion
    ) {
        int n = ts.length;
        int totalSum = 0;
        int rowsScanned = 0;
        for (int g = 0; g < gMinTs.length; g++) {
            if (gMaxTs[g] < qMin || gMinTs[g] > qMax) continue;
            int start = g * granuleSize;
            int end = Math.min(n, start + granuleSize);
            rowsScanned += end - start;
            for (int i = start; i < end; i++) {
                if (ts[i] >= qMin && ts[i] <= qMax && regions[i].equals(targetRegion)) {
                    totalSum += amounts[i];
                }
            }
        }
        return Arrays.asList(totalSum, rowsScanned);
    }
}
`,
    },
    tests: [
      {
        name: 'Prunes 2 of 3 sorted granules — skips 67% of rows before scanning',
        pyCheck: `olap_zone_scan([10, 12, 15, 20, 25, 28, 50, 55, 60], ["US", "EU", "US", "US", "US", "EU", "US", "US", "US"], [100, 50, 200, 300, 400, 999, 700, 800, 900], 3, [10, 20, 50], [15, 28, 60], 22, 30, "US")`,
        jsCheck: `olapZoneScan([10, 12, 15, 20, 25, 28, 50, 55, 60], ["US", "EU", "US", "US", "US", "EU", "US", "US", "US"], [100, 50, 200, 300, 400, 999, 700, 800, 900], 3, [10, 20, 50], [15, 28, 60], 22, 30, "US")`,
        csCheck: `new Solution().OlapZoneScan(new[] { 10, 12, 15, 20, 25, 28, 50, 55, 60 }, new[] { "US", "EU", "US", "US", "US", "EU", "US", "US", "US" }, new[] { 100, 50, 200, 300, 400, 999, 700, 800, 900 }, 3, new[] { 10, 20, 50 }, new[] { 15, 28, 60 }, 22, 30, "US")`,
        javaCheck: `new Solution().olapZoneScan(new int[]{10, 12, 15, 20, 25, 28, 50, 55, 60}, new String[]{"US", "EU", "US", "US", "US", "EU", "US", "US", "US"}, new int[]{100, 50, 200, 300, 400, 999, 700, 800, 900}, 3, new int[]{10, 20, 50}, new int[]{15, 28, 60}, 22, 30, "US")`,
        expected: [400, 3],
      },
      {
        name: 'Spans two adjacent granules including a partial trailing granule',
        pyCheck: `olap_zone_scan([1, 5, 9, 12, 15, 18, 20, 25], ["EU", "US", "US", "US", "EU", "US", "US", "US"], [10, 20, 30, 40, 50, 60, 70, 80], 3, [1, 12, 20], [9, 18, 25], 14, 22, "US")`,
        jsCheck: `olapZoneScan([1, 5, 9, 12, 15, 18, 20, 25], ["EU", "US", "US", "US", "EU", "US", "US", "US"], [10, 20, 30, 40, 50, 60, 70, 80], 3, [1, 12, 20], [9, 18, 25], 14, 22, "US")`,
        csCheck: `new Solution().OlapZoneScan(new[] { 1, 5, 9, 12, 15, 18, 20, 25 }, new[] { "EU", "US", "US", "US", "EU", "US", "US", "US" }, new[] { 10, 20, 30, 40, 50, 60, 70, 80 }, 3, new[] { 1, 12, 20 }, new[] { 9, 18, 25 }, 14, 22, "US")`,
        javaCheck: `new Solution().olapZoneScan(new int[]{1, 5, 9, 12, 15, 18, 20, 25}, new String[]{"EU", "US", "US", "US", "EU", "US", "US", "US"}, new int[]{10, 20, 30, 40, 50, 60, 70, 80}, 3, new int[]{1, 12, 20}, new int[]{9, 18, 25}, 14, 22, "US")`,
        expected: [130, 5],
      },
      {
        name: 'Prunes 100% of granules (0 rows scanned) when query window misses all zone maps',
        pyCheck: `olap_zone_scan([1, 5, 9, 12, 15, 18, 20, 25], ["EU", "US", "US", "US", "EU", "US", "US", "US"], [10, 20, 30, 40, 50, 60, 70, 80], 3, [1, 12, 20], [9, 18, 25], 100, 200, "US")`,
        jsCheck: `olapZoneScan([1, 5, 9, 12, 15, 18, 20, 25], ["EU", "US", "US", "US", "EU", "US", "US", "US"], [10, 20, 30, 40, 50, 60, 70, 80], 3, [1, 12, 20], [9, 18, 25], 100, 200, "US")`,
        csCheck: `new Solution().OlapZoneScan(new[] { 1, 5, 9, 12, 15, 18, 20, 25 }, new[] { "EU", "US", "US", "US", "EU", "US", "US", "US" }, new[] { 10, 20, 30, 40, 50, 60, 70, 80 }, 3, new[] { 1, 12, 20 }, new[] { 9, 18, 25 }, 100, 200, "US")`,
        javaCheck: `new Solution().olapZoneScan(new int[]{1, 5, 9, 12, 15, 18, 20, 25}, new String[]{"EU", "US", "US", "US", "EU", "US", "US", "US"}, new int[]{10, 20, 30, 40, 50, 60, 70, 80}, 3, new int[]{1, 12, 20}, new int[]{9, 18, 25}, 100, 200, "US")`,
        expected: [0, 0],
      },
      {
        name: 'Handles unsorted overlapping Parquet row groups (false-positive granule scanned safely)',
        pyCheck: `olap_zone_scan([50, 10, 60, 70, 20, 30], ["US", "US", "US", "US", "EU", "US"], [15, 25, 35, 45, 55, 65], 2, [10, 60, 20], [50, 70, 30], 15, 35, "US")`,
        jsCheck: `olapZoneScan([50, 10, 60, 70, 20, 30], ["US", "US", "US", "US", "EU", "US"], [15, 25, 35, 45, 55, 65], 2, [10, 60, 20], [50, 70, 30], 15, 35, "US")`,
        csCheck: `new Solution().OlapZoneScan(new[] { 50, 10, 60, 70, 20, 30 }, new[] { "US", "US", "US", "US", "EU", "US" }, new[] { 15, 25, 35, 45, 55, 65 }, 2, new[] { 10, 60, 20 }, new[] { 50, 70, 30 }, 15, 35, "US")`,
        javaCheck: `new Solution().olapZoneScan(new int[]{50, 10, 60, 70, 20, 30}, new String[]{"US", "US", "US", "US", "EU", "US"}, new int[]{15, 25, 35, 45, 55, 65}, 2, new int[]{10, 60, 20}, new int[]{50, 70, 30}, 15, 35, "US")`,
        expected: [65, 4],
      },
    ],
  },

  {
    id: 'ai-vllm-paged-attention',
    episode: 'Ep. 72',
    youtubeVideoId: 'X75ZBDod2fw',
    track: 'AI & LLMs',
    sectorCode: 'SECTOR 02 // AI & LLM INFERENCE (vLLM)',
    title: 'Mini-vLLM: PagedAttention KV Block Allocator & CoW',
    difficulty: 'Medium',
    xp: 190,
    summary:
      'Build vLLM\'s core PagedAttention GPU memory manager: virtual-to-physical KV block tables, zero-copy prefix FORK refcounts, and Copy-on-Write APPEND.',
    description: [
      'Traditional LLM serving pre-allocates huge contiguous GPU VRAM buffers for every request\'s KV Cache, wasting **60% to 80%** of GPU memory on fragmentation. **vLLM\'s PagedAttention** borrows OS Virtual Memory: it divides GPU VRAM into `total_blocks` fixed-size physical KV blocks (each holding `block_size` tokens) mapped via per-request **Block Tables** with reference counts!',
      'Implement `vllm_block_manager(ops, req_ids, vals, total_blocks, block_size)` processing chronological commands (`"ALLOC"`, `"FORK"`, `"APPEND"`, `"FREE"`), returning a list of **remaining free physical blocks** after each command (or `-1` if an `"ALLOC"` or `"APPEND"` exceeds available VRAM, leaving state unchanged!):',
      '• **`"ALLOC"`**: Allocate `ceil(vals[i] / block_size)` lowest-ID free physical blocks for `req_ids[i]` (`ref = 1`, `tokens = vals[i]`).\n• **`"FORK"`**: Create `req_ids[i]` sharing the EXACT same physical blocks as source request `vals[i]` (incrementing `ref[b] += 1` for each block — zero new VRAM!).\n• **`"APPEND"`**: Append `vals[i]` tokens to `req_ids[i]`. If its current last block is partially full (`tokens % block_size != 0`) AND shared (`ref > 1`), trigger **Copy-on-Write** (`1` fresh block to clone the shared tail block, decrementing the old block\'s refcount!), plus allocate any new blocks needed for `ceil((tokens + vals[i]) / block_size)`.\n• **`"FREE"`**: Decrement `ref[b] -= 1` for all blocks owned by `req_ids[i]`; any block whose refcount hits `0` returns to the free pool!',
    ],
    examples: [
      'Input:  total=6, block_size=4: ALLOC r1 6 -> FORK r2 from r1 -> APPEND r2 +1 (CoW!) -> FREE r1 -> FREE r2\nOutput: [4, 4, 3, 4, 6]  (FORK uses 0 blocks; APPEND triggers CoW cloning the partial shared block!)',
      'Input:  total=5, block_size=4: ALLOC r1 4 (full block) -> FORK r2 from r1 -> APPEND r2 +1 (no CoW!)\nOutput: [4, 4, 3]  (Shared block 0 is already full, so APPEND allocates 1 new block without cloning!)',
    ],
    radarHints: [
      'Track `ref = [0] * total_blocks`, a `free` pool of unused physical block IDs (always allocating the smallest available ID), plus `tables[req]` and `toks[req]`.',
      'For `"APPEND"`, compute total blocks needed BEFORE mutating anything: `cow = 1` iff `add > 0 and cur_toks % block_size != 0 and len(tbl) > 0 and ref[tbl[-1]] > 1`, plus `extra = ceil((cur_toks + add) / block_size) - len(tbl)`. If `cow + extra > len(free)`, append `-1` and skip!',
      'On `"FREE"`, only return a physical block to `free` when its reference count drops to `0` — blocks still referenced by a forked sibling stay pinned in VRAM!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def vllm_block_manager(
    ops: list[str],
    req_ids: list[int],
    vals: list[int],
    total_blocks: int,
    block_size: int,
) -> list[int]:
    # Implement PagedAttention ALLOC, FORK (zero-copy), APPEND (CoW), and FREE
    pass
`,
      javascript: `function vllmBlockManager(ops, reqIds, vals, totalBlocks, blockSize) {
  // Implement PagedAttention ALLOC, FORK (zero-copy), APPEND (CoW), and FREE
  return [];
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public int[] VllmBlockManager(
        string[] ops,
        int[] reqIds,
        int[] vals,
        int totalBlocks,
        int blockSize)
    {
        // Implement PagedAttention ALLOC, FORK (zero-copy), APPEND (CoW), and FREE
        return Array.Empty<int>();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public List<Integer> vllmBlockManager(
        String[] ops,
        int[] reqIds,
        int[] vals,
        int totalBlocks,
        int blockSize
    ) {
        // Implement PagedAttention ALLOC, FORK (zero-copy), APPEND (CoW), and FREE
        return new ArrayList<>();
    }
}
`,
    },
    solutionCode: {
      python: `import heapq

def vllm_block_manager(
    ops: list[str],
    req_ids: list[int],
    vals: list[int],
    total_blocks: int,
    block_size: int,
) -> list[int]:
    free_heap = list(range(total_blocks))
    heapq.heapify(free_heap)
    ref = [0] * total_blocks
    tables: dict[int, list[int]] = {}
    toks: dict[int, int] = {}
    out: list[int] = []

    for op, rid, val in zip(ops, req_ids, vals):
        if op == "ALLOC":
            needed = (val + block_size - 1) // block_size if val > 0 else 0
            if len(free_heap) < needed:
                out.append(-1)
                continue
            blks = [heapq.heappop(free_heap) for _ in range(needed)]
            for b in blks:
                ref[b] = 1
            tables[rid] = blks
            toks[rid] = val
            out.append(len(free_heap))
        elif op == "FORK":
            src = val
            blks = list(tables[src])
            for b in blks:
                ref[b] += 1
            tables[rid] = blks
            toks[rid] = toks[src]
            out.append(len(free_heap))
        elif op == "APPEND":
            cur_t = toks[rid]
            tbl = tables[rid]
            new_t = cur_t + val
            target_blks = (new_t + block_size - 1) // block_size if new_t > 0 else 0
            extra = target_blks - len(tbl)
            cow = 1 if (val > 0 and cur_t % block_size != 0 and len(tbl) > 0 and ref[tbl[-1]] > 1) else 0
            if len(free_heap) < cow + extra:
                out.append(-1)
                continue
            if cow == 1:
                old_b = tbl[-1]
                ref[old_b] -= 1
                nb = heapq.heappop(free_heap)
                ref[nb] = 1
                tbl[-1] = nb
            for _ in range(extra):
                nb = heapq.heappop(free_heap)
                ref[nb] = 1
                tbl.append(nb)
            toks[rid] = new_t
            out.append(len(free_heap))
        elif op == "FREE":
            for b in tables.pop(rid, []):
                ref[b] -= 1
                if ref[b] == 0:
                    heapq.heappush(free_heap, b)
            toks.pop(rid, None)
            out.append(len(free_heap))
    return out
`,
      javascript: `function vllmBlockManager(ops, reqIds, vals, totalBlocks, blockSize) {
  const freeSet = new Set();
  for (let i = 0; i < totalBlocks; i++) freeSet.add(i);
  const popMinFree = () => {
    let best = Infinity;
    for (const b of freeSet) if (b < best) best = b;
    freeSet.delete(best);
    return best;
  };

  const ref = new Array(totalBlocks).fill(0);
  const tables = new Map();
  const toks = new Map();
  const out = [];

  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    const rid = reqIds[i];
    const val = vals[i];

    if (op === "ALLOC") {
      const needed = val > 0 ? Math.ceil(val / blockSize) : 0;
      if (freeSet.size < needed) {
        out.push(-1);
        continue;
      }
      const blks = [];
      for (let k = 0; k < needed; k++) {
        const b = popMinFree();
        ref[b] = 1;
        blks.push(b);
      }
      tables.set(rid, blks);
      toks.set(rid, val);
      out.push(freeSet.size);
    } else if (op === "FORK") {
      const src = val;
      const blks = [...tables.get(src)];
      for (const b of blks) ref[b] += 1;
      tables.set(rid, blks);
      toks.set(rid, toks.get(src));
      out.push(freeSet.size);
    } else if (op === "APPEND") {
      const curT = toks.get(rid);
      const tbl = tables.get(rid);
      const newT = curT + val;
      const targetBlks = newT > 0 ? Math.ceil(newT / blockSize) : 0;
      const extra = targetBlks - tbl.length;
      const cow = val > 0 && curT % blockSize !== 0 && tbl.length > 0 && ref[tbl[tbl.length - 1]] > 1 ? 1 : 0;
      if (freeSet.size < cow + extra) {
        out.push(-1);
        continue;
      }
      if (cow === 1) {
        const oldB = tbl[tbl.length - 1];
        ref[oldB] -= 1;
        const nb = popMinFree();
        ref[nb] = 1;
        tbl[tbl.length - 1] = nb;
      }
      for (let k = 0; k < extra; k++) {
        const nb = popMinFree();
        ref[nb] = 1;
        tbl.push(nb);
      }
      toks.set(rid, newT);
      out.push(freeSet.size);
    } else if (op === "FREE") {
      const tbl = tables.get(rid) || [];
      for (const b of tbl) {
        ref[b] -= 1;
        if (ref[b] === 0) freeSet.add(b);
      }
      tables.delete(rid);
      toks.delete(rid);
      out.push(freeSet.size);
    }
  }
  return out;
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public int[] VllmBlockManager(
        string[] ops,
        int[] reqIds,
        int[] vals,
        int totalBlocks,
        int blockSize)
    {
        var freeSet = new SortedSet<int>();
        for (int i = 0; i < totalBlocks; i++) freeSet.Add(i);
        var refCount = new int[totalBlocks];
        var tables = new Dictionary<int, List<int>>();
        var toks = new Dictionary<int, int>();
        var outList = new List<int>();

        int PopMin()
        {
            int b = freeSet.Min;
            freeSet.Remove(b);
            return b;
        }

        for (int i = 0; i < ops.Length; i++)
        {
            string op = ops[i];
            int rid = reqIds[i];
            int val = vals[i];

            if (op == "ALLOC")
            {
                int needed = val > 0 ? (val + blockSize - 1) / blockSize : 0;
                if (freeSet.Count < needed) { outList.Add(-1); continue; }
                var blks = new List<int>();
                for (int k = 0; k < needed; k++)
                {
                    int b = PopMin();
                    refCount[b] = 1;
                    blks.Add(b);
                }
                tables[rid] = blks;
                toks[rid] = val;
                outList.Add(freeSet.Count);
            }
            else if (op == "FORK")
            {
                var blks = new List<int>(tables[val]);
                foreach (int b in blks) refCount[b]++;
                tables[rid] = blks;
                toks[rid] = toks[val];
                outList.Add(freeSet.Count);
            }
            else if (op == "APPEND")
            {
                int curT = toks[rid];
                var tbl = tables[rid];
                int newT = curT + val;
                int targetBlks = newT > 0 ? (newT + blockSize - 1) / blockSize : 0;
                int extra = targetBlks - tbl.Count;
                int cow = (val > 0 && curT % blockSize != 0 && tbl.Count > 0 && refCount[tbl[tbl.Count - 1]] > 1) ? 1 : 0;
                if (freeSet.Count < cow + extra) { outList.Add(-1); continue; }
                if (cow == 1)
                {
                    int oldB = tbl[tbl.Count - 1];
                    refCount[oldB]--;
                    int nb = PopMin();
                    refCount[nb] = 1;
                    tbl[tbl.Count - 1] = nb;
                }
                for (int k = 0; k < extra; k++)
                {
                    int nb = PopMin();
                    refCount[nb] = 1;
                    tbl.Add(nb);
                }
                toks[rid] = newT;
                outList.Add(freeSet.Count);
            }
            else if (op == "FREE")
            {
                if (tables.TryGetValue(rid, out var tbl))
                {
                    foreach (int b in tbl)
                    {
                        refCount[b]--;
                        if (refCount[b] == 0) freeSet.Add(b);
                    }
                    tables.Remove(rid);
                    toks.Remove(rid);
                }
                outList.Add(freeSet.Count);
            }
        }
        return outList.ToArray();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public List<Integer> vllmBlockManager(
        String[] ops,
        int[] reqIds,
        int[] vals,
        int totalBlocks,
        int blockSize
    ) {
        TreeSet<Integer> freeSet = new TreeSet<>();
        for (int i = 0; i < totalBlocks; i++) freeSet.add(i);
        int[] ref = new int[totalBlocks];
        Map<Integer, List<Integer>> tables = new HashMap<>();
        Map<Integer, Integer> toks = new HashMap<>();
        List<Integer> out = new ArrayList<>();

        for (int i = 0; i < ops.length; i++) {
            String op = ops[i];
            int rid = reqIds[i];
            int val = vals[i];

            if (op.equals("ALLOC")) {
                int needed = val > 0 ? (val + blockSize - 1) / blockSize : 0;
                if (freeSet.size() < needed) { out.add(-1); continue; }
                List<Integer> blks = new ArrayList<>();
                for (int k = 0; k < needed; k++) {
                    int b = freeSet.pollFirst();
                    ref[b] = 1;
                    blks.add(b);
                }
                tables.put(rid, blks);
                toks.put(rid, val);
                out.add(freeSet.size());
            } else if (op.equals("FORK")) {
                List<Integer> blks = new ArrayList<>(tables.get(val));
                for (int b : blks) ref[b]++;
                tables.put(rid, blks);
                toks.put(rid, toks.get(val));
                out.add(freeSet.size());
            } else if (op.equals("APPEND")) {
                int curT = toks.get(rid);
                List<Integer> tbl = tables.get(rid);
                int newT = curT + val;
                int targetBlks = newT > 0 ? (newT + blockSize - 1) / blockSize : 0;
                int extra = targetBlks - tbl.size();
                int cow = (val > 0 && curT % blockSize != 0 && !tbl.isEmpty() && ref[tbl.get(tbl.size() - 1)] > 1) ? 1 : 0;
                if (freeSet.size() < cow + extra) { out.add(-1); continue; }
                if (cow == 1) {
                    int oldB = tbl.get(tbl.size() - 1);
                    ref[oldB]--;
                    int nb = freeSet.pollFirst();
                    ref[nb] = 1;
                    tbl.set(tbl.size() - 1, nb);
                }
                for (int k = 0; k < extra; k++) {
                    int nb = freeSet.pollFirst();
                    ref[nb] = 1;
                    tbl.add(nb);
                }
                toks.put(rid, newT);
                out.add(freeSet.size());
            } else if (op.equals("FREE")) {
                List<Integer> tbl = tables.remove(rid);
                if (tbl != null) {
                    for (int b : tbl) {
                        ref[b]--;
                        if (ref[b] == 0) freeSet.add(b);
                    }
                }
                toks.remove(rid);
                out.add(freeSet.size());
            }
        }
        return out;
    }
}
`,
    },
    tests: [
      {
        name: 'Zero-copy FORK shares KV blocks and APPEND triggers Copy-on-Write on partial block',
        pyCheck: `vllm_block_manager(["ALLOC", "FORK", "APPEND", "FREE", "FREE"], [1, 2, 2, 1, 2], [6, 1, 1, 0, 0], 6, 4)`,
        jsCheck: `vllmBlockManager(["ALLOC", "FORK", "APPEND", "FREE", "FREE"], [1, 2, 2, 1, 2], [6, 1, 1, 0, 0], 6, 4)`,
        csCheck: `new Solution().VllmBlockManager(new[] { "ALLOC", "FORK", "APPEND", "FREE", "FREE" }, new[] { 1, 2, 2, 1, 2 }, new[] { 6, 1, 1, 0, 0 }, 6, 4)`,
        javaCheck: `new Solution().vllmBlockManager(new String[]{"ALLOC", "FORK", "APPEND", "FREE", "FREE"}, new int[]{1, 2, 2, 1, 2}, new int[]{6, 1, 1, 0, 0}, 6, 4)`,
        expected: [4, 4, 3, 4, 6],
      },
      {
        name: 'Clean full-block boundary APPEND allocates fresh block without unnecessary CoW',
        pyCheck: `vllm_block_manager(["ALLOC", "FORK", "APPEND", "APPEND", "FREE"], [1, 2, 2, 1, 1], [4, 1, 1, 2, 0], 5, 4)`,
        jsCheck: `vllmBlockManager(["ALLOC", "FORK", "APPEND", "APPEND", "FREE"], [1, 2, 2, 1, 1], [4, 1, 1, 2, 0], 5, 4)`,
        csCheck: `new Solution().VllmBlockManager(new[] { "ALLOC", "FORK", "APPEND", "APPEND", "FREE" }, new[] { 1, 2, 2, 1, 1 }, new[] { 4, 1, 1, 2, 0 }, 5, 4)`,
        javaCheck: `new Solution().vllmBlockManager(new String[]{"ALLOC", "FORK", "APPEND", "APPEND", "FREE"}, new int[]{1, 2, 2, 1, 1}, new int[]{4, 1, 1, 2, 0}, 5, 4)`,
        expected: [4, 4, 3, 2, 3],
      },
      {
        name: 'Rejects OOM ALLOC and APPEND cleanly (-1) without corrupting live VRAM state',
        pyCheck: `vllm_block_manager(["ALLOC", "ALLOC", "APPEND", "APPEND", "FREE"], [1, 2, 1, 1, 1], [10, 1, 3, 2, 0], 3, 4)`,
        jsCheck: `vllmBlockManager(["ALLOC", "ALLOC", "APPEND", "APPEND", "FREE"], [1, 2, 1, 1, 1], [10, 1, 3, 2, 0], 3, 4)`,
        csCheck: `new Solution().VllmBlockManager(new[] { "ALLOC", "ALLOC", "APPEND", "APPEND", "FREE" }, new[] { 1, 2, 1, 1, 1 }, new[] { 10, 1, 3, 2, 0 }, 3, 4)`,
        javaCheck: `new Solution().vllmBlockManager(new String[]{"ALLOC", "ALLOC", "APPEND", "APPEND", "FREE"}, new int[]{1, 2, 1, 1, 1}, new int[]{10, 1, 3, 2, 0}, 3, 4)`,
        expected: [0, -1, -1, 0, 3],
      },
      {
        name: 'Handles combined Copy-on-Write plus multi-block expansion in a single APPEND',
        pyCheck: `vllm_block_manager(["ALLOC", "FORK", "APPEND", "FREE"], [1, 2, 2, 1], [5, 1, 6, 0], 6, 4)`,
        jsCheck: `vllmBlockManager(["ALLOC", "FORK", "APPEND", "FREE"], [1, 2, 2, 1], [5, 1, 6, 0], 6, 4)`,
        csCheck: `new Solution().VllmBlockManager(new[] { "ALLOC", "FORK", "APPEND", "FREE" }, new[] { 1, 2, 2, 1 }, new[] { 5, 1, 6, 0 }, 6, 4)`,
        javaCheck: `new Solution().vllmBlockManager(new String[]{"ALLOC", "FORK", "APPEND", "FREE"}, new int[]{1, 2, 2, 1}, new int[]{5, 1, 6, 0}, 6, 4)`,
        expected: [4, 4, 2, 3],
      },
    ],
  },

  {
    id: 'ai-causal-self-attention',
    episode: 'Ep. 73',
    track: 'AI & LLMs',
    sectorCode: 'SECTOR 02 // TRANSFORMERS (2017 PAPER)',
    title: 'Attention Is All You Need: Causal Scaled Dot-Product Attention',
    difficulty: 'Medium',
    xp: 195,
    summary:
      'Implement the exact Scaled Dot-Product Attention equation from Vaswani et al. (2017) with 1/sqrt(d_k) scaling, numerically stable softmax, and optional causal decoder masking.',
    description: [
      'The 2017 Google paper **"Attention Is All You Need"** replaced sequential RNNs with a single parallel matrix equation: `Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k) + Mask) * V`.',
      'Implement `scaled_dot_attention(Q, K, V, causal)` given query matrix `Q` (`N x d_k`), key matrix `K` (`M x d_k`), value matrix `V` (`M x d_v`), and boolean `causal`.',
      'For each query row `i`, compute scaled dot products `dot(Q[i], K[j]) / sqrt(d_k)`. When `causal == True` (Decoder Masked Self-Attention), **mask out all future keys `j > i`** (treating their attention weight as `0.0` before softmax!). Apply numerically stable softmax over the visible keys, return the weighted sum of `V` rows, and **round every output float to 4 decimal places**.',
    ],
    examples: [
      'Input:  Q=[[1,0],[0,1],[1,1]], K=Q, V=[[6,0],[0,12],[2,8]], causal=True\nOutput: [[6.0, 0.0], [1.9814, 8.0371], [2.4965, 7.007]]  (Token 0 sees ONLY itself!)',
      'Input:  Same Q, K, V with causal=False (Encoder Bidirectional Attention)\nOutput: [[3.2089, 5.5822], [1.9889, 8.0222], [2.4965, 7.007]]  (Every token sees all 3 keys!)',
    ],
    radarHints: [
      'Divide every dot product by `sqrt(d_k)` where `d_k = len(Q[0])` — without this scaling, large `d_k` pushes softmax into saturated regions with near-zero gradients!',
      'For numerical stability, subtract `max_score` from each row\'s visible scores before calling `exp(...)` so large logits never overflow!',
      'When `causal` is `True`, simply restrict visible key indices `j` to `0 .. min(i, M - 1)` — mathematically identical to adding `-infinity` for `j > i`!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `import math

def scaled_dot_attention(
    Q: list[list[float]],
    K: list[list[float]],
    V: list[list[float]],
    causal: bool,
) -> list[list[float]]:
    # Compute softmax(Q K^T / sqrt(d_k) + mask) V rounded to 4 decimal places
    pass
`,
      javascript: `function scaledDotAttention(Q, K, V, causal) {
  // Compute softmax(Q K^T / sqrt(d_k) + mask) V rounded to 4 decimal places
  return [];
}
`,
      csharp: `using System;

public class Solution
{
    public double[][] ScaledDotAttention(double[][] Q, double[][] K, double[][] V, bool causal)
    {
        // Compute softmax(Q K^T / sqrt(d_k) + mask) V rounded to 4 decimal places
        return Array.Empty<double[]>();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public List<List<Double>> scaledDotAttention(double[][] Q, double[][] K, double[][] V, boolean causal) {
        // Compute softmax(Q K^T / sqrt(d_k) + mask) V rounded to 4 decimal places
        return new ArrayList<>();
    }
}
`,
    },
    solutionCode: {
      python: `import math

def scaled_dot_attention(
    Q: list[list[float]],
    K: list[list[float]],
    V: list[list[float]],
    causal: bool,
) -> list[list[float]]:
    dk = len(Q[0])
    dv = len(V[0])
    scale = math.sqrt(dk)
    out: list[list[float]] = []

    for i, q in enumerate(Q):
        limit = min(i + 1, len(K)) if causal else len(K)
        scores = [
            sum(q[t] * K[j][t] for t in range(dk)) / scale
            for j in range(limit)
        ]
        mx = max(scores)
        exps = [math.exp(s - mx) for s in scores]
        tot = sum(exps)
        weights = [e / tot for e in exps]

        row = []
        for c in range(dv):
            val = sum(weights[j] * V[j][c] for j in range(limit))
            row.append(round(val, 4))
        out.append(row)
    return out
`,
      javascript: `function scaledDotAttention(Q, K, V, causal) {
  const dk = Q[0].length;
  const dv = V[0].length;
  const scale = Math.sqrt(dk);
  const out = [];

  for (let i = 0; i < Q.length; i++) {
    const limit = causal ? Math.min(i + 1, K.length) : K.length;
    const scores = [];
    let mx = -Infinity;
    for (let j = 0; j < limit; j++) {
      let dot = 0;
      for (let t = 0; t < dk; t++) dot += Q[i][t] * K[j][t];
      const s = dot / scale;
      scores.push(s);
      if (s > mx) mx = s;
    }
    const exps = scores.map((s) => Math.exp(s - mx));
    const tot = exps.reduce((a, b) => a + b, 0);
    const weights = exps.map((e) => e / tot);

    const row = [];
    for (let c = 0; c < dv; c++) {
      let val = 0;
      for (let j = 0; j < limit; j++) val += weights[j] * V[j][c];
      row.push(Math.round(val * 10000) / 10000);
    }
    out.push(row);
  }
  return out;
}
`,
      csharp: `using System;

public class Solution
{
    public double[][] ScaledDotAttention(double[][] Q, double[][] K, double[][] V, bool causal)
    {
        int n = Q.Length, dk = Q[0].Length, dv = V[0].Length;
        double scale = Math.Sqrt(dk);
        var outMat = new double[n][];

        for (int i = 0; i < n; i++)
        {
            int limit = causal ? Math.Min(i + 1, K.Length) : K.Length;
            var scores = new double[limit];
            double mx = double.NegativeInfinity;
            for (int j = 0; j < limit; j++)
            {
                double dot = 0;
                for (int t = 0; t < dk; t++) dot += Q[i][t] * K[j][t];
                scores[j] = dot / scale;
                if (scores[j] > mx) mx = scores[j];
            }
            var exps = new double[limit];
            double tot = 0;
            for (int j = 0; j < limit; j++)
            {
                exps[j] = Math.Exp(scores[j] - mx);
                tot += exps[j];
            }
            outMat[i] = new double[dv];
            for (int c = 0; c < dv; c++)
            {
                double val = 0;
                for (int j = 0; j < limit; j++) val += (exps[j] / tot) * V[j][c];
                outMat[i][c] = Math.Round(val, 4, MidpointRounding.AwayFromZero);
            }
        }
        return outMat;
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public List<List<Double>> scaledDotAttention(double[][] Q, double[][] K, double[][] V, boolean causal) {
        int n = Q.length, dk = Q[0].length, dv = V[0].length;
        double scale = Math.sqrt(dk);
        List<List<Double>> out = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            int limit = causal ? Math.min(i + 1, K.length) : K.length;
            double[] scores = new double[limit];
            double mx = Double.NEGATIVE_INFINITY;
            for (int j = 0; j < limit; j++) {
                double dot = 0;
                for (int t = 0; t < dk; t++) dot += Q[i][t] * K[j][t];
                scores[j] = dot / scale;
                if (scores[j] > mx) mx = scores[j];
            }
            double[] exps = new double[limit];
            double tot = 0;
            for (int j = 0; j < limit; j++) {
                exps[j] = Math.exp(scores[j] - mx);
                tot += exps[j];
            }
            List<Double> row = new ArrayList<>();
            for (int c = 0; c < dv; c++) {
                double val = 0;
                for (int j = 0; j < limit; j++) val += (exps[j] / tot) * V[j][c];
                row.add(Math.round(val * 10000.0) / 10000.0);
            }
            out.add(row);
        }
        return out;
    }
}
`,
    },
    tests: [
      {
        name: 'Causal decoder mask prevents token 0 from peeking at future tokens',
        pyCheck: `scaled_dot_attention([[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]], [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]], [[6.0, 0.0], [0.0, 12.0], [2.0, 8.0]], True)`,
        jsCheck: `scaledDotAttention([[1, 0], [0, 1], [1, 1]], [[1, 0], [0, 1], [1, 1]], [[6, 0], [0, 12], [2, 8]], true)`,
        csCheck: `new Solution().ScaledDotAttention(new[] { new[] { 1.0, 0.0 }, new[] { 0.0, 1.0 }, new[] { 1.0, 1.0 } }, new[] { new[] { 1.0, 0.0 }, new[] { 0.0, 1.0 }, new[] { 1.0, 1.0 } }, new[] { new[] { 6.0, 0.0 }, new[] { 0.0, 12.0 }, new[] { 2.0, 8.0 } }, true)`,
        javaCheck: `new Solution().scaledDotAttention(new double[][]{{1, 0}, {0, 1}, {1, 1}}, new double[][]{{1, 0}, {0, 1}, {1, 1}}, new double[][]{{6, 0}, {0, 12}, {2, 8}}, true)`,
        expected: [[6.0, 0.0], [1.9814, 8.0371], [2.4965, 7.007]],
      },
      {
        name: 'Non-causal encoder self-attention attends bidirectionally across all tokens',
        pyCheck: `scaled_dot_attention([[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]], [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]], [[6.0, 0.0], [0.0, 12.0], [2.0, 8.0]], False)`,
        jsCheck: `scaledDotAttention([[1, 0], [0, 1], [1, 1]], [[1, 0], [0, 1], [1, 1]], [[6, 0], [0, 12], [2, 8]], false)`,
        csCheck: `new Solution().ScaledDotAttention(new[] { new[] { 1.0, 0.0 }, new[] { 0.0, 1.0 }, new[] { 1.0, 1.0 } }, new[] { new[] { 1.0, 0.0 }, new[] { 0.0, 1.0 }, new[] { 1.0, 1.0 } }, new[] { new[] { 6.0, 0.0 }, new[] { 0.0, 12.0 }, new[] { 2.0, 8.0 } }, false)`,
        javaCheck: `new Solution().scaledDotAttention(new double[][]{{1, 0}, {0, 1}, {1, 1}}, new double[][]{{1, 0}, {0, 1}, {1, 1}}, new double[][]{{6, 0}, {0, 12}, {2, 8}}, false)`,
        expected: [[3.2089, 5.5822], [1.9889, 8.0222], [2.4965, 7.007]],
      },
      {
        name: 'Verifies exact 1/sqrt(d_k) scaling on 4-dimensional keys',
        pyCheck: `scaled_dot_attention([[2.0, 0.0, 0.0, 0.0], [0.0, 2.0, 0.0, 0.0]], [[2.0, 0.0, 0.0, 0.0], [0.0, 2.0, 0.0, 0.0]], [[1.0, 0.0], [0.0, 1.0]], False)`,
        jsCheck: `scaledDotAttention([[2, 0, 0, 0], [0, 2, 0, 0]], [[2, 0, 0, 0], [0, 2, 0, 0]], [[1, 0], [0, 1]], false)`,
        csCheck: `new Solution().ScaledDotAttention(new[] { new[] { 2.0, 0.0, 0.0, 0.0 }, new[] { 0.0, 2.0, 0.0, 0.0 } }, new[] { new[] { 2.0, 0.0, 0.0, 0.0 }, new[] { 0.0, 2.0, 0.0, 0.0 } }, new[] { new[] { 1.0, 0.0 }, new[] { 0.0, 1.0 } }, false)`,
        javaCheck: `new Solution().scaledDotAttention(new double[][]{{2, 0, 0, 0}, {0, 2, 0, 0}}, new double[][]{{2, 0, 0, 0}, {0, 2, 0, 0}}, new double[][]{{1, 0}, {0, 1}}, false)`,
        expected: [[0.8808, 0.1192], [0.1192, 0.8808]],
      },
      {
        name: 'Supports rectangular Encoder-Decoder Cross-Attention (2 queries x 3 keys)',
        pyCheck: `scaled_dot_attention([[1.0, 0.0], [0.0, 1.0]], [[1.0, 0.0], [0.0, 1.0], [0.0, 0.0]], [[12.0], [24.0], [36.0]], False)`,
        jsCheck: `scaledDotAttention([[1, 0], [0, 1]], [[1, 0], [0, 1], [0, 0]], [[12], [24], [36]], false)`,
        csCheck: `new Solution().ScaledDotAttention(new[] { new[] { 1.0, 0.0 }, new[] { 0.0, 1.0 } }, new[] { new[] { 1.0, 0.0 }, new[] { 0.0, 1.0 }, new[] { 0.0, 0.0 } }, new[] { new[] { 12.0 }, new[] { 24.0 }, new[] { 36.0 } }, false)`,
        javaCheck: `new Solution().scaledDotAttention(new double[][]{{1, 0}, {0, 1}}, new double[][]{{1, 0}, {0, 1}, {0, 0}}, new double[][]{{12}, {24}, {36}}, false)`,
        expected: [[20.9372], [24.0]],
      },
    ],
  },
];
