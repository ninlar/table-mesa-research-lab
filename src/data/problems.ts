import type { LabTestCase, LanguageId } from '../runners/types';
import { ARRAY_PATTERN_LABS } from './arrayPatternLabs';

export type TrackId =
  | 'DSA'
  | 'AI & LLMs'
  | 'Systems'
  | 'Networking'
  | 'Compilers'
  | 'Databases';

export interface LabProblem {
  id: string;
  episode: string;
  track: TrackId;
  sectorCode: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  xp: number;
  summary: string;
  description: string[];
  examples: string[];
  radarHints: string[];
  languages: LanguageId[];
  youtubeVideoId?: string;
  starterCode: Partial<Record<LanguageId, string>>;
  solutionCode: Partial<Record<LanguageId, string>>;
  sqlSetup?: string;
  tests: LabTestCase[];
}

export const TRACKS: { id: 'ALL' | TrackId; label: string; sector: string }[] = [
  { id: 'ALL', label: 'All Sectors', sector: 'ALL' },
  { id: 'DSA', label: 'DSA Foundations', sector: 'S-01' },
  { id: 'AI & LLMs', label: 'AI & LLMs', sector: 'S-02' },
  { id: 'Systems', label: 'Systems & Distributed', sector: 'S-03' },
  { id: 'Networking', label: 'Networking', sector: 'S-04' },
  { id: 'Compilers', label: 'Compilers & Runtimes', sector: 'S-05' },
  { id: 'Databases', label: 'Database Engines', sector: 'S-06' },
];

export const PROBLEMS: LabProblem[] = [
  {
    id: 'bfs-nearest-exit',
    episode: 'Ep. 1',
    youtubeVideoId: 'amLR1FaDuH4',
    track: 'DSA',
    sectorCode: 'SECTOR 01 // BFS',
    title: 'Nearest Exit from Entrance in Maze',
    difficulty: 'Medium',
    xp: 120,
    summary: 'Find the shortest number of steps from an entrance cell to any border exit in an unweighted 2D maze.',
    description: [
      'You are given an m x n matrix `maze` (0-indexed) containing empty cells `.` and walls `+`, along with your starting position `entrance = [row, col]`.',
      'In one step you can move up, down, left, or right into an empty cell. An **exit** is any empty cell on the border of the maze — note that the `entrance` itself does NOT count as an exit.',
      'Return the minimum number of steps to reach the nearest exit, or `-1` if no path exists.',
    ],
    examples: [
      'Input:  maze = [["+","+",".","+"],[".",".",".","+"],["+","+","+","."]], entrance = [1, 2]\nOutput: 1  (Step up to [0, 2])',
      'Input:  maze = [["+","+","+"],[".",".","."],["+","+","+"]], entrance = [1, 0]\nOutput: 2  (Walk right to [1, 2])',
    ],
    radarHints: [
      'Unweighted grid + "minimum steps / shortest path" immediately triggers Breadth-First Search (BFS).',
      'Use a FIFO queue (`collections.deque` in Python) so every wave expands strictly by distance + 1.',
      'Mark cells visited the moment you enqueue them (not when popping) to avoid duplicate queue blowups.',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `from collections import deque

def nearest_exit(maze: list[list[str]], entrance: list[int]) -> int:
    # Write your BFS solution here
    pass
`,
      javascript: `function nearestExit(maze, entrance) {
  // Write your BFS solution here
  return -1;
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public int NearestExit(char[][] maze, int[] entrance)
    {
        // Write your BFS solution here
        return -1;
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int nearestExit(char[][] maze, int[] entrance) {
        // Write your BFS solution here
        return -1;
    }
}
`,
    },
    solutionCode: {
      python: `from collections import deque

def nearest_exit(maze: list[list[str]], entrance: list[int]) -> int:
    rows, cols = len(maze), len(maze[0])
    sr, sc = entrance
    q = deque([(sr, sc, 0)])
    visited = {(sr, sc)}

    while q:
        r, c, dist = q.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and maze[nr][nc] == '.' and (nr, nc) not in visited:
                if nr == 0 or nr == rows - 1 or nc == 0 or nc == cols - 1:
                    return dist + 1
                visited.add((nr, nc))
                q.append((nr, nc, dist + 1))
    return -1
`,
      javascript: `function nearestExit(maze, entrance) {
  const rows = maze.length, cols = maze[0].length;
  const [sr, sc] = entrance;
  const queue = [[sr, sc, 0]];
  const visited = new Set([sr + ',' + sc]);
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];

  let head = 0;
  while (head < queue.length) {
    const [r, c, dist] = queue[head++];
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      const key = nr + ',' + nc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && maze[nr][nc] === '.' && !visited.has(key)) {
        if (nr === 0 || nr === rows - 1 || nc === 0 || nc === cols - 1) return dist + 1;
        visited.add(key);
        queue.push([nr, nc, dist + 1]);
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
    public int NearestExit(char[][] maze, int[] entrance)
    {
        int rows = maze.Length, cols = maze[0].Length;
        int sr = entrance[0], sc = entrance[1];
        var q = new Queue<(int r, int c, int d)>();
        var visited = new HashSet<(int, int)> { (sr, sc) };
        q.Enqueue((sr, sc, 0));

        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };

        while (q.Count > 0)
        {
            var (r, c, dist) = q.Dequeue();
            for (int i = 0; i < 4; i++)
            {
                int nr = r + dr[i], nc = c + dc[i];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && maze[nr][nc] == '.' && visited.Add((nr, nc)))
                {
                    if (nr == 0 || nr == rows - 1 || nc == 0 || nc == cols - 1)
                        return dist + 1;
                    q.Enqueue((nr, nc, dist + 1));
                }
            }
        }
        return -1;
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int nearestExit(char[][] maze, int[] entrance) {
        int rows = maze.length, cols = maze[0].length;
        int sr = entrance[0], sc = entrance[1];
        Deque<int[]> q = new ArrayDeque<>();
        boolean[][] visited = new boolean[rows][cols];
        q.offer(new int[]{sr, sc, 0});
        visited[sr][sc] = true;

        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            int r = cur[0], c = cur[1], dist = cur[2];
            for (int[] d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && maze[nr][nc] == '.' && !visited[nr][nc]) {
                    if (nr == 0 || nr == rows - 1 || nc == 0 || nc == cols - 1) return dist + 1;
                    visited[nr][nc] = true;
                    q.offer(new int[]{nr, nc, dist + 1});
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
        name: 'Example 1: One step north to border exit',
        pyCheck: `nearest_exit([["+","+",".","+"],[".",".",".","+"],["+","+","+","."]], [1, 2])`,
        jsCheck: `nearestExit([["+","+",".","+"],[".",".",".","+"],["+","+","+","."]], [1, 2])`,
        csCheck: `new Solution().NearestExit(new[] { new[] {'+','+','.','+'}, new[] {'.','.','.','+'}, new[] {'+','+','+','.'} }, new[] { 1, 2 })`,
        javaCheck: `new Solution().nearestExit(new char[][]{{'+','+','.','+'},{'.','.','.','+'},{'+','+','+','.'}}, new int[]{1, 2})`,
        expected: 1,
      },
      {
        name: 'Example 2: Entrance on border does not count',
        pyCheck: `nearest_exit([["+","+","+"],[".",".","."],["+","+","+"]], [1, 0])`,
        jsCheck: `nearestExit([["+","+","+"],[".",".","."],["+","+","+"]], [1, 0])`,
        csCheck: `new Solution().NearestExit(new[] { new[] {'+','+','+'}, new[] {'.','.','.'}, new[] {'+','+','+'} }, new[] { 1, 0 })`,
        javaCheck: `new Solution().nearestExit(new char[][]{{'+','+','+'},{'.','.','.'},{'+','+','+'}}, new int[]{1, 0})`,
        expected: 2,
      },
      {
        name: 'Blocked completely: returns -1',
        pyCheck: `nearest_exit([[".","+"]], [0, 0])`,
        jsCheck: `nearestExit([[".","+"]], [0, 0])`,
        csCheck: `new Solution().NearestExit(new[] { new[] {'.','+'} }, new[] { 0, 0 })`,
        javaCheck: `new Solution().nearestExit(new char[][]{{'.','+'}}, new int[]{0, 0})`,
        expected: -1,
      },
    ],
  },
  {
    id: 'stack-simplify-path',
    episode: 'Ep. 2',
    youtubeVideoId: 'web_SQawu8o',
    track: 'DSA',
    sectorCode: 'SECTOR 01 // STACK',
    title: 'Simplify Unix File Path',
    difficulty: 'Medium',
    xp: 110,
    summary: 'Canonicalize a messy Unix-style path containing ".", "..", and repeated slashes using a Stack.',
    description: [
      'Given an absolute Unix file path `path` starting with `/`, simplify it into its canonical absolute path.',
      'A single period `.` refers to the current directory, a double period `..` moves up one directory level, and multiple consecutive slashes `//` act as a single slash.',
      'Return the simplified canonical path starting with `/` and with no trailing slash (unless it is the root `/`).',
    ],
    examples: [
      'Input:  path = "/home//foo/"\nOutput: "/home/foo"',
      'Input:  path = "/a/./b/../../c/"\nOutput: "/c"',
    ],
    radarHints: [
      'Whenever you see "undo / go back to most recent state" (`..`), your Stack Radar should light up immediately.',
      'Split on `/`, ignore empty tokens and `.`, pop on `..` when the stack is non-empty, and push valid directory names.',
      'Join the remaining stack items with `/` prefixed by a leading `/`.',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def simplify_path(path: str) -> str:
    # Use a stack to resolve directory segments
    pass
`,
      javascript: `function simplifyPath(path) {
  // Use a stack to resolve directory segments
  return "/";
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public string SimplifyPath(string path)
    {
        // Use a stack to resolve directory segments
        return "/";
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public String simplifyPath(String path) {
        // Use a stack to resolve directory segments
        return "/";
    }
}
`,
    },
    solutionCode: {
      python: `def simplify_path(path: str) -> str:
    stack = []
    for part in path.split('/'):
        if part == '' or part == '.':
            continue
        elif part == '..':
            if stack:
                stack.pop()
        else:
            stack.append(part)
    return '/' + '/'.join(stack)
`,
      javascript: `function simplifyPath(path) {
  const stack = [];
  for (const part of path.split('/')) {
    if (!part || part === '.') continue;
    if (part === '..') {
      if (stack.length) stack.pop();
    } else {
      stack.push(part);
    }
  }
  return '/' + stack.join('/');
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public string SimplifyPath(string path)
    {
        var stack = new List<string>();
        foreach (var part in path.Split('/'))
        {
            if (part.Length == 0 || part == ".") continue;
            if (part == "..")
            {
                if (stack.Count > 0) stack.RemoveAt(stack.Count - 1);
            }
            else
            {
                stack.Add(part);
            }
        }
        return "/" + string.Join("/", stack);
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public String simplifyPath(String path) {
        List<String> stack = new ArrayList<>();
        for (String part : path.split("/")) {
            if (part.isEmpty() || part.equals(".")) continue;
            if (part.equals("..")) {
                if (!stack.isEmpty()) stack.remove(stack.size() - 1);
            } else {
                stack.add(part);
            }
        }
        return "/" + String.join("/", stack);
    }
}
`,
    },
    tests: [
      { name: 'Repeated slashes & trailing slash', pyCheck: `simplify_path("/home//foo/")`, jsCheck: `simplifyPath("/home//foo/")`, csCheck: `new Solution().SimplifyPath("/home//foo/")`, javaCheck: `new Solution().simplifyPath("/home//foo/")`, expected: '/home/foo' },
      { name: 'Popping past root stays at /', pyCheck: `simplify_path("/../")`, jsCheck: `simplifyPath("/../")`, csCheck: `new Solution().SimplifyPath("/../")`, javaCheck: `new Solution().simplifyPath("/../")`, expected: '/' },
      { name: 'Nested dot and double-dot navigation', pyCheck: `simplify_path("/a/./b/../../c/")`, jsCheck: `simplifyPath("/a/./b/../../c/")`, csCheck: `new Solution().SimplifyPath("/a/./b/../../c/")`, javaCheck: `new Solution().simplifyPath("/a/./b/../../c/")`, expected: '/c' },
      { name: 'Triple dots are a valid folder name', pyCheck: `simplify_path("/.../a/../b/c/../d/./")`, jsCheck: `simplifyPath("/.../a/../b/c/../d/./")`, csCheck: `new Solution().SimplifyPath("/.../a/../b/c/../d/./")`, javaCheck: `new Solution().simplifyPath("/.../a/../b/c/../d/./")`, expected: '/.../b/d' },
    ],
  },
  {
    id: 'heap-top-k-frequent',
    episode: 'Ep. 3',
    youtubeVideoId: 'qy-WHDXAxlY',
    track: 'DSA',
    sectorCode: 'SECTOR 01 // HEAPS',
    title: 'Top K Frequent Elements',
    difficulty: 'Medium',
    xp: 120,
    summary: 'Return the k most frequent integers from an array in better than O(N log N) time.',
    description: [
      'Given an integer array `nums` and an integer `k`, return the `k` most frequent elements sorted in ascending order (for deterministic comparison).',
      'Aim for `O(N log K)` using a Min-Heap of size `k`, or `O(N)` using Bucket Sort by frequency!',
    ],
    examples: [
      'Input:  nums = [1, 1, 1, 2, 2, 3], k = 2\nOutput: [1, 2]',
    ],
    radarHints: [
      'Phrase "Top K / K Largest / K Most Frequent" is the classic Heap / Bucket Sort radar signal.',
      'First count frequencies in `O(N)` using a Hash Map (`collections.Counter`).',
      'Maintain a Min-Heap capped at size `k` so the smallest frequency is always evicted in `O(log K)`.',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `from collections import Counter
import heapq

def top_k_frequent(nums: list[int], k: int) -> list[int]:
    # Return the k most frequent numbers sorted ascending
    pass
`,
      javascript: `function topKFrequent(nums, k) {
  // Return the k most frequent numbers sorted ascending
  return [];
}
`,
      csharp: `using System;
using System.Collections.Generic;
using System.Linq;

public class Solution
{
    public int[] TopKFrequent(int[] nums, int k)
    {
        // Return the k most frequent numbers sorted ascending
        return Array.Empty<int>();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        // Return the k most frequent numbers sorted ascending
        return new int[0];
    }
}
`,
    },
    solutionCode: {
      python: `from collections import Counter
import heapq

def top_k_frequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)
    top = heapq.nlargest(k, counts.keys(), key=counts.get)
    return sorted(top)
`,
      javascript: `function topKFrequent(nums, k) {
  const counts = new Map();
  for (const n of nums) counts.set(n, (counts.get(n) || 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([num]) => num)
    .sort((a, b) => a - b);
}
`,
      csharp: `using System;
using System.Collections.Generic;
using System.Linq;

public class Solution
{
    public int[] TopKFrequent(int[] nums, int k)
    {
        var counts = new Dictionary<int, int>();
        foreach (int n in nums)
            counts[n] = counts.TryGetValue(n, out int c) ? c + 1 : 1;

        var minHeap = new PriorityQueue<int, int>();
        foreach (var (num, freq) in counts)
        {
            minHeap.Enqueue(num, freq);
            if (minHeap.Count > k) minHeap.Dequeue();
        }

        var result = new List<int>(k);
        while (minHeap.Count > 0) result.Add(minHeap.Dequeue());
        result.Sort();
        return result.ToArray();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> counts = new HashMap<>();
        for (int n : nums) counts.merge(n, 1, Integer::sum);

        PriorityQueue<Integer> minHeap = new PriorityQueue<>(Comparator.comparingInt(counts::get));
        for (int num : counts.keySet()) {
            minHeap.offer(num);
            if (minHeap.size() > k) minHeap.poll();
        }

        int[] res = new int[k];
        for (int i = 0; i < k; i++) res[i] = minHeap.poll();
        Arrays.sort(res);
        return res;
    }
}
`,
    },
    tests: [
      { name: 'Classic frequency distribution', pyCheck: `top_k_frequent([1,1,1,2,2,3], 2)`, jsCheck: `topKFrequent([1,1,1,2,2,3], 2)`, csCheck: `new Solution().TopKFrequent(new[] { 1, 1, 1, 2, 2, 3 }, 2)`, javaCheck: `new Solution().topKFrequent(new int[]{1, 1, 1, 2, 2, 3}, 2)`, expected: [1, 2] },
      { name: 'Single element array', pyCheck: `top_k_frequent([42], 1)`, jsCheck: `topKFrequent([42], 1)`, csCheck: `new Solution().TopKFrequent(new[] { 42 }, 1)`, javaCheck: `new Solution().topKFrequent(new int[]{42}, 1)`, expected: [42] },
      { name: 'Negative numbers included', pyCheck: `top_k_frequent([-1,-1,5,5,5,2], 2)`, jsCheck: `topKFrequent([-1,-1,5,5,5,2], 2)`, csCheck: `new Solution().TopKFrequent(new[] { -1, -1, 5, 5, 5, 2 }, 2)`, javaCheck: `new Solution().topKFrequent(new int[]{-1, -1, 5, 5, 5, 2}, 2)`, expected: [-1, 5] },
    ],
  },
  {
    id: 'lru-cache-engine',
    episode: 'Ep. 5',
    youtubeVideoId: 'o8rQdfKUzMs',
    track: 'DSA',
    sectorCode: 'SECTOR 01 // HASH + LIST',
    title: 'Design an O(1) LRU Cache',
    difficulty: 'Medium',
    xp: 150,
    summary: 'Build a Least Recently Used cache supporting O(1) get and put with automatic capacity eviction.',
    description: [
      'Implement an `LRUCache(capacity)` class with two `O(1)` operations:',
      '`get(key)`: Return the value if the key exists (and mark it most recently used), otherwise return `-1`.',
      '`put(key, value)`: Insert or update the key. If the cache exceeds `capacity`, evict the least recently used key!',
    ],
    examples: [
      'cache = LRUCache(2)\ncache.put(1, 10); cache.put(2, 20)\ncache.get(1) -> 10   (2 is now LRU)\ncache.put(3, 30)     (evicts 2!)\ncache.get(2) -> -1',
    ],
    radarHints: [
      'O(1) key lookup = Hash Map; O(1) recency promotion & tail eviction = Doubly Linked List.',
      'In Python, `collections.OrderedDict` implements a Hash Map + Doubly Linked List under the hood (`move_to_end`, `popitem(last=False)`).',
      'In JavaScript, `Map` preserves insertion order — delete and re-set a key to promote it to most-recently-used!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int):
        pass

    def get(self, key: int) -> int:
        pass

    def put(self, key: int, value: int) -> None:
        pass
`,
      javascript: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }
  get(key) {
    return -1;
  }
  put(key, value) {
  }
}
`,
      csharp: `using System.Collections.Generic;

public class LRUCache
{
    public LRUCache(int capacity)
    {
    }

    public int Get(int key)
    {
        return -1;
    }

    public void Put(int key, int value)
    {
    }
}
`,
      java: `import java.util.*;

public class LRUCache {
    public LRUCache(int capacity) {
    }

    public int get(int key) {
        return -1;
    }

    public void put(int key, int value) {
    }
}
`,
    },
    solutionCode: {
      python: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.od = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.od:
            return -1
        self.od.move_to_end(key)
        return self.od[key]

    def put(self, key: int, value: int) -> None:
        if key in self.od:
            self.od.move_to_end(key)
        self.od[key] = value
        if len(self.od) > self.cap:
            self.od.popitem(last=False)
`,
      javascript: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }
  put(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
      const oldest = this.map.keys().next().value;
      this.map.delete(oldest);
    }
  }
}
`,
      csharp: `using System.Collections.Generic;

public class LRUCache
{
    private readonly int _cap;
    private readonly Dictionary<int, LinkedListNode<(int Key, int Val)>> _map = new();
    private readonly LinkedList<(int Key, int Val)> _list = new();

    public LRUCache(int capacity) => _cap = capacity;

    public int Get(int key)
    {
        if (!_map.TryGetValue(key, out var node)) return -1;
        _list.Remove(node);
        _list.AddLast(node);
        return node.Value.Val;
    }

    public void Put(int key, int value)
    {
        if (_map.TryGetValue(key, out var existing))
        {
            _list.Remove(existing);
            existing.Value = (key, value);
            _list.AddLast(existing);
            return;
        }
        var node = new LinkedListNode<(int, int)>((key, value));
        _list.AddLast(node);
        _map[key] = node;
        if (_map.Count > _cap)
        {
            var oldest = _list.First!;
            _list.RemoveFirst();
            _map.Remove(oldest.Value.Key);
        }
    }
}
`,
      java: `import java.util.*;

public class LRUCache {
    private final LinkedHashMap<Integer, Integer> map;

    public LRUCache(int capacity) {
        this.map = new LinkedHashMap<>(capacity, 0.75f, true) {
            @Override
            protected boolean removeEldestEntry(Map.Entry<Integer, Integer> eldest) {
                return size() > capacity;
            }
        };
    }

    public int get(int key) {
        return map.getOrDefault(key, -1);
    }

    public void put(int key, int value) {
        map.put(key, value);
    }
}
`,
    },
    tests: [
      {
        name: 'Evicts least recently used after get() promotion',
        pyCheck: `(lambda c: [c.put(1,10), c.put(2,20), c.get(1), c.put(3,30), c.get(2), c.get(3)][2::2])(LRUCache(2))`,
        jsCheck: `(() => { const c = new LRUCache(2); c.put(1,10); c.put(2,20); const a = c.get(1); c.put(3,30); return [a, c.get(2), c.get(3)]; })()`,
        csCheck: `new Func<int[]>(() => { var c = new LRUCache(2); c.Put(1, 10); c.Put(2, 20); int a = c.Get(1); c.Put(3, 30); return new[] { a, c.Get(2), c.Get(3) }; })()`,
        javaCheck: `((java.util.function.Supplier<int[]>) () -> { LRUCache c = new LRUCache(2); c.put(1, 10); c.put(2, 20); int a = c.get(1); c.put(3, 30); return new int[]{a, c.get(2), c.get(3)}; }).get()`,
        expected: [10, -1, 30],
      },
      {
        name: 'Updating existing key refreshes recency',
        pyCheck: `(lambda c: [c.put(1,1), c.put(2,2), c.put(1,99), c.put(3,3), c.get(1), c.get(2)][4:])(LRUCache(2))`,
        jsCheck: `(() => { const c = new LRUCache(2); c.put(1,1); c.put(2,2); c.put(1,99); c.put(3,3); return [c.get(1), c.get(2)]; })()`,
        csCheck: `new Func<int[]>(() => { var c = new LRUCache(2); c.Put(1, 1); c.Put(2, 2); c.Put(1, 99); c.Put(3, 3); return new[] { c.Get(1), c.Get(2) }; })()`,
        javaCheck: `((java.util.function.Supplier<int[]>) () -> { LRUCache c = new LRUCache(2); c.put(1, 1); c.put(2, 2); c.put(1, 99); c.put(3, 3); return new int[]{c.get(1), c.get(2)}; }).get()`,
        expected: [99, -1],
      },
    ],
  },
  {
    id: 'ai-bpe-merge',
    episode: 'Ep. 44',
    youtubeVideoId: 'a_jf2gZ5zOE',
    track: 'AI & LLMs',
    sectorCode: 'SECTOR 02 // LLM TOKENIZER',
    title: 'Byte-Pair Encoding (BPE) Merge Step',
    difficulty: 'Medium',
    xp: 140,
    summary: 'Implement one core training merge step of the BPE subword tokenizer used by GPT & Gemini.',
    description: [
      'In Byte-Pair Encoding (Episode 44), a tokenizer starts with a list of integer token IDs and repeatedly finds the most frequent adjacent pair `(a, b)` to replace with a brand-new `new_id`.',
      'Write `bpe_merge_once(ids, new_id)` that finds the most frequent adjacent pair (breaking ties by choosing the lexicographically smallest pair) and replaces every non-overlapping occurrence left-to-right with `new_id`.',
      'If `len(ids) < 2`, return `ids` unchanged.',
    ],
    examples: [
      'Input:  ids = [1, 2, 3, 1, 2], new_id = 99\nOutput: [99, 3, 99]   (Pair (1, 2) appears twice!)',
    ],
    radarHints: [
      'Count all adjacent pairs `(ids[i], ids[i+1])` in a single `O(N)` pass.',
      'Select the pair with max count (and smallest `(a, b)` tuple on ties).',
      'Walk with index `i`: when `(ids[i], ids[i+1])` matches the best pair, emit `new_id` and jump `i += 2`; otherwise emit `ids[i]` and `i += 1`.',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def bpe_merge_once(ids: list[int], new_id: int) -> list[int]:
    # Find most frequent adjacent pair and merge left-to-right
    pass
`,
      javascript: `function bpeMergeOnce(ids, newId) {
  // Find most frequent adjacent pair and merge left-to-right
  return ids;
}
`,
      csharp: `using System.Collections.Generic;

public class Solution
{
    public int[] BpeMergeOnce(int[] ids, int newId)
    {
        // Find most frequent adjacent pair and merge left-to-right
        return ids;
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int[] bpeMergeOnce(int[] ids, int newId) {
        // Find most frequent adjacent pair and merge left-to-right
        return ids;
    }
}
`,
    },
    solutionCode: {
      python: `def bpe_merge_once(ids: list[int], new_id: int) -> list[int]:
    if len(ids) < 2:
        return list(ids)
    counts = {}
    for i in range(len(ids) - 1):
        pair = (ids[i], ids[i + 1])
        counts[pair] = counts.get(pair, 0) + 1
    best = min(counts.keys(), key=lambda p: (-counts[p], p))
    out, i = [], 0
    while i < len(ids):
        if i + 1 < len(ids) and (ids[i], ids[i + 1]) == best:
            out.append(new_id)
            i += 2
        else:
            out.append(ids[i])
            i += 1
    return out
`,
      javascript: `function bpeMergeOnce(ids, newId) {
  if (ids.length < 2) return [...ids];
  const counts = new Map();
  for (let i = 0; i < ids.length - 1; i++) {
    const k = ids[i] + ',' + ids[i + 1];
    counts.set(k, (counts.get(k) || 0) + 1);
  }
  let bestPair = null, bestCnt = -1;
  for (const [k, cnt] of counts.entries()) {
    const pair = k.split(',').map(Number);
    if (cnt > bestCnt || (cnt === bestCnt && (pair[0] < bestPair[0] || (pair[0] === bestPair[0] && pair[1] < bestPair[1])))) {
      bestCnt = cnt;
      bestPair = pair;
    }
  }
  const out = [];
  for (let i = 0; i < ids.length; ) {
    if (i + 1 < ids.length && ids[i] === bestPair[0] && ids[i + 1] === bestPair[1]) {
      out.push(newId);
      i += 2;
    } else {
      out.push(ids[i]);
      i += 1;
    }
  }
  return out;
}
`,
      csharp: `using System.Collections.Generic;
using System.Linq;

public class Solution
{
    public int[] BpeMergeOnce(int[] ids, int newId)
    {
        if (ids.Length < 2) return (int[])ids.Clone();
        var counts = new Dictionary<(int A, int B), int>();
        for (int i = 0; i < ids.Length - 1; i++)
        {
            var pair = (ids[i], ids[i + 1]);
            counts[pair] = counts.TryGetValue(pair, out int c) ? c + 1 : 1;
        }

        var best = counts
            .OrderByDescending(kv => kv.Value)
            .ThenBy(kv => kv.Key.A)
            .ThenBy(kv => kv.Key.B)
            .First().Key;

        var result = new List<int>(ids.Length);
        for (int i = 0; i < ids.Length; )
        {
            if (i + 1 < ids.Length && ids[i] == best.A && ids[i + 1] == best.B)
            {
                result.Add(newId);
                i += 2;
            }
            else
            {
                result.Add(ids[i]);
                i += 1;
            }
        }
        return result.ToArray();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int[] bpeMergeOnce(int[] ids, int newId) {
        if (ids.length < 2) return ids.clone();
        Map<String, Integer> counts = new HashMap<>();
        for (int i = 0; i < ids.length - 1; i++) {
            String key = ids[i] + "," + ids[i + 1];
            counts.merge(key, 1, Integer::sum);
        }

        int bestA = 0, bestB = 0, bestCnt = -1;
        for (Map.Entry<String, Integer> e : counts.entrySet()) {
            String[] parts = e.getKey().split(",");
            int a = Integer.parseInt(parts[0]), b = Integer.parseInt(parts[1]);
            int cnt = e.getValue();
            if (cnt > bestCnt || (cnt == bestCnt && (a < bestA || (a == bestA && b < bestB)))) {
                bestCnt = cnt;
                bestA = a;
                bestB = b;
            }
        }

        List<Integer> out = new ArrayList<>(ids.length);
        for (int i = 0; i < ids.length; ) {
            if (i + 1 < ids.length && ids[i] == bestA && ids[i + 1] == bestB) {
                out.add(newId);
                i += 2;
            } else {
                out.add(ids[i]);
                i += 1;
            }
        }
        return out.stream().mapToInt(Integer::intValue).toArray();
    }
}
`,
    },
    tests: [
      { name: 'Merges most frequent pair (1, 2)', pyCheck: `bpe_merge_once([1, 2, 3, 1, 2], 99)`, jsCheck: `bpeMergeOnce([1, 2, 3, 1, 2], 99)`, csCheck: `new Solution().BpeMergeOnce(new[] { 1, 2, 3, 1, 2 }, 99)`, javaCheck: `new Solution().bpeMergeOnce(new int[]{1, 2, 3, 1, 2}, 99)`, expected: [99, 3, 99] },
      { name: 'Handles overlapping repeats left-to-right', pyCheck: `bpe_merge_once([7, 7, 7], 50)`, jsCheck: `bpeMergeOnce([7, 7, 7], 50)`, csCheck: `new Solution().BpeMergeOnce(new[] { 7, 7, 7 }, 50)`, javaCheck: `new Solution().bpeMergeOnce(new int[]{7, 7, 7}, 50)`, expected: [50, 7] },
      { name: 'Tie-breaks lexicographically', pyCheck: `bpe_merge_once([5, 6, 1, 2], 100)`, jsCheck: `bpeMergeOnce([5, 6, 1, 2], 100)`, csCheck: `new Solution().BpeMergeOnce(new[] { 5, 6, 1, 2 }, 100)`, javaCheck: `new Solution().bpeMergeOnce(new int[]{5, 6, 1, 2}, 100)`, expected: [5, 6, 100] },
    ],
  },
  {
    id: 'ai-scaled-attention',
    episode: 'Ep. 45',
    youtubeVideoId: 'ffXoXngceyY',
    track: 'AI & LLMs',
    sectorCode: 'SECTOR 02 // TRANSFORMERS',
    title: 'Numerically Stable Softmax & Attention',
    difficulty: 'Hard',
    xp: 180,
    summary: 'Compute numerically stable Softmax probabilities over Q*K / sqrt(d) attention scores.',
    description: [
      'Every Transformer head computes `scores[i] = dot(q, keys[i]) / sqrt(d)` and converts those scores into probabilities via **Softmax**.',
      'To avoid floating-point `exp()` overflow (just like FlashAttention in Episode 50!), subtract `max(scores)` before exponentiating.',
      'Implement `attention_weights(q, keys)` returning a list of softmax probabilities rounded to 4 decimal places.',
    ],
    examples: [
      'Input:  q = [1.0, 0.0], keys = [[1.0, 0.0], [0.0, 1.0]]\nOutput: [0.6698, 0.3302]',
    ],
    radarHints: [
      'Divide every dot product by `math.sqrt(len(q))` so gradients stay well-behaved as dimension grows.',
      'Always shift logits by `m = max(scores)` before calling `exp(s - m)` so large numbers never produce `NaN`.',
      'Verify your final output weights sum to `1.0`!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `import math

def attention_weights(q: list[float], keys: list[list[float]]) -> list[float]:
    # Compute scaled dot products + numerically stable softmax (rounded to 4 decimals)
    pass
`,
      javascript: `function attentionWeights(q, keys) {
  // Compute scaled dot products + numerically stable softmax (rounded to 4 decimals)
  return [];
}
`,
      csharp: `using System;
using System.Linq;

public class Solution
{
    public double[] AttentionWeights(double[] q, double[][] keys)
    {
        // Compute scaled dot products + numerically stable softmax (rounded to 4 decimals)
        return Array.Empty<double>();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public double[] attentionWeights(double[] q, double[][] keys) {
        // Compute scaled dot products + numerically stable softmax (rounded to 4 decimals)
        return new double[0];
    }
}
`,
    },
    solutionCode: {
      python: `import math

def attention_weights(q: list[float], keys: list[list[float]]) -> list[float]:
    scale = math.sqrt(len(q))
    scores = [sum(a * b for a, b in zip(q, k)) / scale for k in keys]
    m = max(scores)
    exps = [math.exp(s - m) for s in scores]
    total = sum(exps)
    return [round(e / total, 4) for e in exps]
`,
      javascript: `function attentionWeights(q, keys) {
  const scale = Math.sqrt(q.length);
  const scores = keys.map(k => k.reduce((acc, v, i) => acc + v * q[i], 0) / scale);
  const m = Math.max(...scores);
  const exps = scores.map(s => Math.exp(s - m));
  const total = exps.reduce((a, b) => a + b, 0);
  return exps.map(e => Math.round((e / total) * 10000) / 10000);
}
`,
      csharp: `using System;
using System.Linq;

public class Solution
{
    public double[] AttentionWeights(double[] q, double[][] keys)
    {
        double scale = Math.Sqrt(q.Length);
        double[] scores = keys.Select(k =>
        {
            double dot = 0;
            for (int i = 0; i < q.Length; i++) dot += q[i] * k[i];
            return dot / scale;
        }).ToArray();

        double maxScore = scores.Max();
        double[] exps = scores.Select(s => Math.Exp(s - maxScore)).ToArray();
        double total = exps.Sum();
        return exps.Select(e => Math.Round(e / total, 4)).ToArray();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public double[] attentionWeights(double[] q, double[][] keys) {
        double scale = Math.sqrt(q.length);
        double[] scores = new double[keys.length];
        double maxScore = Double.NEGATIVE_INFINITY;
        for (int i = 0; i < keys.length; i++) {
            double dot = 0.0;
            for (int j = 0; j < q.length; j++) dot += q[j] * keys[i][j];
            scores[i] = dot / scale;
            if (scores[i] > maxScore) maxScore = scores[i];
        }

        double[] exps = new double[keys.length];
        double sum = 0.0;
        for (int i = 0; i < scores.length; i++) {
            exps[i] = Math.exp(scores[i] - maxScore);
            sum += exps[i];
        }

        double[] out = new double[exps.length];
        for (int i = 0; i < exps.length; i++) {
            out[i] = Math.round((exps[i] / sum) * 10000.0) / 10000.0;
        }
        return out;
    }
}
`,
    },
    tests: [
      {
        name: 'Orthogonal keys in 2D (scaled by sqrt(2))',
        pyCheck: `attention_weights([1.0, 0.0], [[1.0, 0.0], [0.0, 1.0]])`,
        jsCheck: `attentionWeights([1.0, 0.0], [[1.0, 0.0], [0.0, 1.0]])`,
        csCheck: `new Solution().AttentionWeights(new[] { 1.0, 0.0 }, new[] { new[] { 1.0, 0.0 }, new[] { 0.0, 1.0 } })`,
        javaCheck: `new Solution().attentionWeights(new double[]{1.0, 0.0}, new double[][]{{1.0, 0.0}, {0.0, 1.0}})`,
        expected: [0.6698, 0.3302],
      },
      {
        name: 'Uniform keys produce uniform 0.5 weights',
        pyCheck: `attention_weights([2.0, 2.0], [[1.0, 1.0], [1.0, 1.0]])`,
        jsCheck: `attentionWeights([2.0, 2.0], [[1.0, 1.0], [1.0, 1.0]])`,
        csCheck: `new Solution().AttentionWeights(new[] { 2.0, 2.0 }, new[] { new[] { 1.0, 1.0 }, new[] { 1.0, 1.0 } })`,
        javaCheck: `new Solution().attentionWeights(new double[]{2.0, 2.0}, new double[][]{{1.0, 1.0}, {1.0, 1.0}})`,
        expected: [0.5, 0.5],
      },
      {
        name: 'Overflow-safe with huge logits (1000.0)',
        pyCheck: `attention_weights([1000.0], [[1.0], [1.0]])`,
        jsCheck: `attentionWeights([1000.0], [[1.0], [1.0]])`,
        csCheck: `new Solution().AttentionWeights(new[] { 1000.0 }, new[] { new[] { 1.0 }, new[] { 1.0 } })`,
        javaCheck: `new Solution().attentionWeights(new double[]{1000.0}, new double[][]{{1.0}, {1.0}})`,
        expected: [0.5, 0.5],
      },
    ],
  },
  {
    id: 'sys-consistent-hash-ring',
    episode: 'Ep. 52',
    youtubeVideoId: 'nLkuZPX1EWg',
    track: 'Systems',
    sectorCode: 'SECTOR 03 // DISTRIBUTED',
    title: 'Consistent Hash Ring Router',
    difficulty: 'Medium',
    xp: 140,
    summary: 'Route keys clockwise onto a sorted consistent hash ring with O(log N) binary search and wrap-around.',
    description: [
      'Distributed caches and sharded databases (Episode 52) map nodes onto positions around a circular hash ring so adding or removing a server only moves `1/N` of keys.',
      'Given a list of `(position, node_name)` ring entries (not guaranteed sorted!) and a `key_pos` integer, implement `route_key(ring, key_pos)` returning the `node_name` of the first node clockwise at position `>= key_pos` — wrapping around to the smallest position on the ring if `key_pos` exceeds all nodes.',
    ],
    examples: [
      'Input:  ring = [[30, "db-B"], [10, "db-A"], [80, "db-C"]], key_pos = 35\nOutput: "db-C"\nInput:  key_pos = 95\nOutput: "db-A"  (wraps clockwise past 0!)',
    ],
    radarHints: [
      'Sort the ring positions first, then use Binary Search (`bisect_left`) to locate the first position >= `key_pos` in `O(log N)`.',
      'If binary search returns `len(ring)`, wrap around to index `0` (`idx % len(ring)`).',
      'In production, assign 100+ Virtual Nodes per physical server so shards stay evenly balanced!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `import bisect

def route_key(ring: list[list], key_pos: int) -> str:
    # Return node_name clockwise >= key_pos (with wrap-around)
    pass
`,
      javascript: `function routeKey(ring, keyPos) {
  // Return node_name clockwise >= keyPos (with wrap-around)
  return "";
}
`,
      csharp: `using System;
using System.Linq;

public class Solution
{
    public string RouteKey((int Pos, string Node)[] ring, int keyPos)
    {
        // Return Node clockwise >= keyPos (with wrap-around)
        return "";
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public String routeKey(Object[][] ring, int keyPos) {
        // Each entry is { (Integer) pos, (String) nodeName }
        // Return nodeName clockwise >= keyPos (with wrap-around)
        return "";
    }
}
`,
    },
    solutionCode: {
      python: `import bisect

def route_key(ring: list[list], key_pos: int) -> str:
    ordered = sorted(ring, key=lambda x: x[0])
    positions = [p for p, _ in ordered]
    idx = bisect.bisect_left(positions, key_pos) % len(ordered)
    return ordered[idx][1]
`,
      javascript: `function routeKey(ring, keyPos) {
  const ordered = [...ring].sort((a, b) => a[0] - b[0]);
  let lo = 0, hi = ordered.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (ordered[mid][0] < keyPos) lo = mid + 1;
    else hi = mid;
  }
  return ordered[lo % ordered.length][1];
}
`,
      csharp: `using System;
using System.Linq;

public class Solution
{
    public string RouteKey((int Pos, string Node)[] ring, int keyPos)
    {
        var ordered = ring.OrderBy(r => r.Pos).ToArray();
        int lo = 0, hi = ordered.Length;
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (ordered[mid].Pos < keyPos) lo = mid + 1;
            else hi = mid;
        }
        return ordered[lo % ordered.Length].Node;
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public String routeKey(Object[][] ring, int keyPos) {
        Object[][] ordered = ring.clone();
        Arrays.sort(ordered, Comparator.comparingInt(a -> (Integer) a[0]));
        int lo = 0, hi = ordered.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if ((Integer) ordered[mid][0] < keyPos) lo = mid + 1;
            else hi = mid;
        }
        return (String) ordered[lo % ordered.length][1];
    }
}
`,
    },
    tests: [
      { name: 'Routes clockwise to next node', pyCheck: `route_key([[30,"db-B"],[10,"db-A"],[80,"db-C"]], 35)`, jsCheck: `routeKey([[30,"db-B"],[10,"db-A"],[80,"db-C"]], 35)`, csCheck: `new Solution().RouteKey(new[] { (30, "db-B"), (10, "db-A"), (80, "db-C") }, 35)`, javaCheck: `new Solution().routeKey(new Object[][]{{30, "db-B"}, {10, "db-A"}, {80, "db-C"}}, 35)`, expected: 'db-C' },
      { name: 'Wraps around past highest position', pyCheck: `route_key([[30,"db-B"],[10,"db-A"],[80,"db-C"]], 95)`, jsCheck: `routeKey([[30,"db-B"],[10,"db-A"],[80,"db-C"]], 95)`, csCheck: `new Solution().RouteKey(new[] { (30, "db-B"), (10, "db-A"), (80, "db-C") }, 95)`, javaCheck: `new Solution().routeKey(new Object[][]{{30, "db-B"}, {10, "db-A"}, {80, "db-C"}}, 95)`, expected: 'db-A' },
      { name: 'Exact hit on node position', pyCheck: `route_key([[30,"db-B"],[10,"db-A"],[80,"db-C"]], 30)`, jsCheck: `routeKey([[30,"db-B"],[10,"db-A"],[80,"db-C"]], 30)`, csCheck: `new Solution().RouteKey(new[] { (30, "db-B"), (10, "db-A"), (80, "db-C") }, 30)`, javaCheck: `new Solution().routeKey(new Object[][]{{30, "db-B"}, {10, "db-A"}, {80, "db-C"}}, 30)`, expected: 'db-B' },
    ],
  },
  {
    id: 'net-tcp-cwnd-sim',
    episode: 'Ep. 53',
    youtubeVideoId: 'Hldkg9ZlgrQ',
    track: 'Networking',
    sectorCode: 'SECTOR 04 // TCP',
    title: 'Simulate TCP Slow Start & AIMD Sawtooth',
    difficulty: 'Easy',
    xp: 110,
    summary: 'Trace TCP congestion window (cwnd) growth across ACK round trips and packet loss events.',
    description: [
      'Implement `simulate_tcp_cwnd(events, ssthresh)` simulating classic TCP Reno Congestion Control (Episode 53) starting at `cwnd = 1`:',
      'For each event in `events`: if `"ACK"`, double `cwnd` while `cwnd < ssthresh` (Slow Start), otherwise increment `cwnd += 1` (Congestion Avoidance).',
      'If `"LOSS"`, set `ssthresh = max(1, cwnd // 2)` and `cwnd = ssthresh` (Fast Recovery multiplicative decrease). Return the list of `cwnd` values recorded after each event.',
    ],
    examples: [
      'Input:  events = ["ACK", "ACK", "ACK", "ACK", "LOSS", "ACK"], ssthresh = 4\nOutput: [2, 4, 5, 6, 3, 4]',
    ],
    radarHints: [
      'Track `cwnd = 1` and `ssthresh` as integers; check `cwnd < ssthresh` BEFORE updating on each `"ACK"`.',
      'During Slow Start, `cwnd = min(cwnd * 2, ssthresh)` or simple doubling — here when `cwnd < ssthresh`, double `cwnd *= 2`!',
      'Notice the iconic sawtooth pattern: fast exponential climb -> linear +1 crawl -> cut in half on loss!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def simulate_tcp_cwnd(events: list[str], ssthresh: int) -> list[int]:
    # Start at cwnd = 1 and return history after each event
    pass
`,
      javascript: `function simulateTcpCwnd(events, ssthresh) {
  // Start at cwnd = 1 and return history after each event
  return [];
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public int[] SimulateTcpCwnd(string[] events, int ssthresh)
    {
        // Start at cwnd = 1 and return history after each event
        return Array.Empty<int>();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int[] simulateTcpCwnd(String[] events, int ssthresh) {
        // Start at cwnd = 1 and return history after each event
        return new int[0];
    }
}
`,
    },
    solutionCode: {
      python: `def simulate_tcp_cwnd(events: list[str], ssthresh: int) -> list[int]:
    cwnd = 1
    hist = []
    for ev in events:
        if ev == "ACK":
            if cwnd < ssthresh:
                cwnd *= 2
            else:
                cwnd += 1
        elif ev == "LOSS":
            ssthresh = max(1, cwnd // 2)
            cwnd = ssthresh
        hist.append(cwnd)
    return hist
`,
      javascript: `function simulateTcpCwnd(events, ssthresh) {
  let cwnd = 1;
  const hist = [];
  for (const ev of events) {
    if (ev === "ACK") {
      cwnd = cwnd < ssthresh ? cwnd * 2 : cwnd + 1;
    } else if (ev === "LOSS") {
      ssthresh = Math.max(1, Math.floor(cwnd / 2));
      cwnd = ssthresh;
    }
    hist.push(cwnd);
  }
  return hist;
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public int[] SimulateTcpCwnd(string[] events, int ssthresh)
    {
        int cwnd = 1;
        var hist = new int[events.Length];
        for (int i = 0; i < events.Length; i++)
        {
            if (events[i] == "ACK")
            {
                cwnd = cwnd < ssthresh ? cwnd * 2 : cwnd + 1;
            }
            else if (events[i] == "LOSS")
            {
                ssthresh = Math.Max(1, cwnd / 2);
                cwnd = ssthresh;
            }
            hist[i] = cwnd;
        }
        return hist;
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public int[] simulateTcpCwnd(String[] events, int ssthresh) {
        int cwnd = 1;
        int[] hist = new int[events.length];
        for (int i = 0; i < events.length; i++) {
            if ("ACK".equals(events[i])) {
                cwnd = cwnd < ssthresh ? cwnd * 2 : cwnd + 1;
            } else if ("LOSS".equals(events[i])) {
                ssthresh = Math.max(1, cwnd / 2);
                cwnd = ssthresh;
            }
            hist[i] = cwnd;
        }
        return hist;
    }
}
`,
    },
    tests: [
      {
        name: 'Slow start -> linear climb -> sawtooth drop',
        pyCheck: `simulate_tcp_cwnd(["ACK","ACK","ACK","ACK","LOSS","ACK"], 4)`,
        jsCheck: `simulateTcpCwnd(["ACK","ACK","ACK","ACK","LOSS","ACK"], 4)`,
        csCheck: `new Solution().SimulateTcpCwnd(new[] { "ACK", "ACK", "ACK", "ACK", "LOSS", "ACK" }, 4)`,
        javaCheck: `new Solution().simulateTcpCwnd(new String[]{"ACK", "ACK", "ACK", "ACK", "LOSS", "ACK"}, 4)`,
        expected: [2, 4, 5, 6, 3, 4],
      },
      {
        name: 'Repeated losses never drop below 1',
        pyCheck: `simulate_tcp_cwnd(["LOSS","LOSS","ACK"], 8)`,
        jsCheck: `simulateTcpCwnd(["LOSS","LOSS","ACK"], 8)`,
        csCheck: `new Solution().SimulateTcpCwnd(new[] { "LOSS", "LOSS", "ACK" }, 8)`,
        javaCheck: `new Solution().simulateTcpCwnd(new String[]{"LOSS", "LOSS", "ACK"}, 8)`,
        expected: [1, 1, 2],
      },
    ],
  },
  {
    id: 'comp-ssa-optimizer',
    episode: 'Ep. 56',
    youtubeVideoId: 'DAMfprDhL2M',
    track: 'Compilers',
    sectorCode: 'SECTOR 05 // LLVM SSA',
    title: 'LLVM-Style SSA Constant Folder & DCE',
    difficulty: 'Medium',
    xp: 150,
    summary: 'Write a real two-pass compiler optimizer: Constant Folding + Dead Code Elimination over SSA IR.',
    description: [
      'Given an SSA instruction list `ir` where each instruction is `[dst, op, a, b]` (with `op` in `"const"`, `"add"`, `"mul"`), and a target `return_reg`:',
      '**Pass 1 (Constant Folding):** Track known constant integer values; fold any `"add"` or `"mul"` whose operands are both known integers into `[dst, "const", value, None]`.',
      '**Pass 2 (Dead Code Elimination):** Keep ONLY instructions reachable backward from `return_reg`, preserving original order!',
    ],
    examples: [
      'Input:  ir = [["t1","const",60,null], ["t2","mul","t1",60], ["dead","add",1,2]], return_reg = "t2"\nOutput: [["t2", "const", 3600, null]]',
    ],
    radarHints: [
      'Because the input is in SSA form (every `dst` assigned once), a plain dict `consts[dst] = val` works with zero aliasing bugs!',
      'During Pass 2, start with `live = {return_reg}` and iterate `reversed(folded)` — whenever `dst in live`, keep it and add any string operands to `live`.',
      'Don\'t forget to reverse the kept list back into execution order before returning!',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `def optimize_ssa(ir: list[list], return_reg: str) -> list[list]:
    # Pass 1: Constant Folding, Pass 2: Backward DCE
    pass
`,
      javascript: `function optimizeSsa(ir, returnReg) {
  // Pass 1: Constant Folding, Pass 2: Backward DCE
  return [];
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public object[][] OptimizeSsa(object[][] ir, string returnReg)
    {
        // Pass 1: Constant Folding, Pass 2: Backward DCE
        return Array.Empty<object[]>();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public Object[][] optimizeSsa(Object[][] ir, String returnReg) {
        // Pass 1: Constant Folding, Pass 2: Backward DCE
        return new Object[0][];
    }
}
`,
    },
    solutionCode: {
      python: `def optimize_ssa(ir: list[list], return_reg: str) -> list[list]:
    consts, folded = {}, []
    for dst, op, a, b in ir:
        va = consts.get(a, a) if isinstance(a, str) else a
        vb = consts.get(b, b) if isinstance(b, str) else b
        if op == 'const':
            consts[dst] = va
            folded.append([dst, 'const', va, None])
        elif isinstance(va, int) and isinstance(vb, int):
            val = va + vb if op == 'add' else va * vb
            consts[dst] = val
            folded.append([dst, 'const', val, None])
        else:
            folded.append([dst, op, va, vb])

    live = {return_reg}
    kept = []
    for inst in reversed(folded):
        dst, op, a, b = inst
        if dst in live:
            kept.append(inst)
            for arg in (a, b):
                if isinstance(arg, str):
                    live.add(arg)
    return list(reversed(kept))
`,
      javascript: `function optimizeSsa(ir, returnReg) {
  const consts = new Map();
  const folded = [];
  for (const [dst, op, a, b] of ir) {
    const va = typeof a === 'string' && consts.has(a) ? consts.get(a) : a;
    const vb = typeof b === 'string' && consts.has(b) ? consts.get(b) : b;
    if (op === 'const') {
      consts.set(dst, va);
      folded.push([dst, 'const', va, null]);
    } else if (typeof va === 'number' && typeof vb === 'number') {
      const val = op === 'add' ? va + vb : va * vb;
      consts.set(dst, val);
      folded.push([dst, 'const', val, null]);
    } else {
      folded.push([dst, op, va, vb]);
    }
  }
  const live = new Set([returnReg]);
  const kept = [];
  for (let i = folded.length - 1; i >= 0; i--) {
    const inst = folded[i];
    if (live.has(inst[0])) {
      kept.push(inst);
      if (typeof inst[2] === 'string') live.add(inst[2]);
      if (typeof inst[3] === 'string') live.add(inst[3]);
    }
  }
  return kept.reverse();
}
`,
      csharp: `using System;
using System.Collections.Generic;

public class Solution
{
    public object[][] OptimizeSsa(object[][] ir, string returnReg)
    {
        var consts = new Dictionary<string, int>();
        var folded = new List<object[]>();

        foreach (var inst in ir)
        {
            string dst = (string)inst[0];
            string op = (string)inst[1];
            object a = inst[2] is string sa && consts.TryGetValue(sa, out int ca) ? ca : inst[2];
            object b = inst[3] is string sb && consts.TryGetValue(sb, out int cb) ? cb : inst[3];

            if (op == "const" && a is int iv)
            {
                consts[dst] = iv;
                folded.Add(new object[] { dst, "const", iv, null });
            }
            else if (a is int ia && b is int ib)
            {
                int val = op == "add" ? ia + ib : ia * ib;
                consts[dst] = val;
                folded.Add(new object[] { dst, "const", val, null });
            }
            else
            {
                folded.Add(new object[] { dst, op, a, b });
            }
        }

        var live = new HashSet<string> { returnReg };
        var kept = new List<object[]>();
        for (int i = folded.Count - 1; i >= 0; i--)
        {
            var inst = folded[i];
            if (live.Contains((string)inst[0]))
            {
                kept.Add(inst);
                if (inst[2] is string ra) live.Add(ra);
                if (inst[3] is string rb) live.Add(rb);
            }
        }
        kept.Reverse();
        return kept.ToArray();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public Object[][] optimizeSsa(Object[][] ir, String returnReg) {
        Map<String, Integer> consts = new HashMap<>();
        List<Object[]> folded = new ArrayList<>();

        for (Object[] inst : ir) {
            String dst = (String) inst[0];
            String op = (String) inst[1];
            Object a = (inst[2] instanceof String && consts.containsKey(inst[2])) ? consts.get(inst[2]) : inst[2];
            Object b = (inst[3] instanceof String && consts.containsKey(inst[3])) ? consts.get(inst[3]) : inst[3];

            if ("const".equals(op) && a instanceof Integer) {
                consts.put(dst, (Integer) a);
                folded.add(new Object[]{dst, "const", a, null});
            } else if (a instanceof Integer && b instanceof Integer) {
                int val = "add".equals(op) ? ((Integer) a + (Integer) b) : ((Integer) a * (Integer) b);
                consts.put(dst, val);
                folded.add(new Object[]{dst, "const", val, null});
            } else {
                folded.add(new Object[]{dst, op, a, b});
            }
        }

        Set<String> live = new HashSet<>();
        live.add(returnReg);
        List<Object[]> kept = new ArrayList<>();
        for (int i = folded.size() - 1; i >= 0; i--) {
            Object[] inst = folded.get(i);
            if (live.contains((String) inst[0])) {
                kept.add(inst);
                if (inst[2] instanceof String) live.add((String) inst[2]);
                if (inst[3] instanceof String) live.add((String) inst[3]);
            }
        }
        Collections.reverse(kept);
        return kept.toArray(new Object[0][]);
    }
}
`,
    },
    tests: [
      {
        name: 'Folds 60*60 and eliminates unused dead branch',
        pyCheck: `optimize_ssa([["t1","const",60,None],["t2","mul","t1",60],["dead","add",1,2]], "t2")`,
        jsCheck: `optimizeSsa([["t1","const",60,null],["t2","mul","t1",60],["dead","add",1,2]], "t2")`,
        csCheck: `new Solution().OptimizeSsa(new object[][] { new object[] { "t1", "const", 60, null }, new object[] { "t2", "mul", "t1", 60 }, new object[] { "dead", "add", 1, 2 } }, "t2")`,
        javaCheck: `new Solution().optimizeSsa(new Object[][]{{"t1", "const", 60, null}, {"t2", "mul", "t1", 60}, {"dead", "add", 1, 2}}, "t2")`,
        expected: [['t2', 'const', 3600, null]],
      },
      {
        name: 'Keeps runtime input parameter dependencies',
        pyCheck: `optimize_ssa([["c","const",10,None],["res","add","arg0","c"],["unused","mul","arg0",2]], "res")`,
        jsCheck: `optimizeSsa([["c","const",10,null],["res","add","arg0","c"],["unused","mul","arg0",2]], "res")`,
        csCheck: `new Solution().OptimizeSsa(new object[][] { new object[] { "c", "const", 10, null }, new object[] { "res", "add", "arg0", "c" }, new object[] { "unused", "mul", "arg0", 2 } }, "res")`,
        javaCheck: `new Solution().optimizeSsa(new Object[][]{{"c", "const", 10, null}, {"res", "add", "arg0", "c"}, {"unused", "mul", "arg0", 2}}, "res")`,
        expected: [['res', 'add', 'arg0', 10]],
      },
    ],
  },
  {
    id: 'comp-tricolor-gc',
    episode: 'Ep. 57',
    youtubeVideoId: 'nu_T7W2fUJw',
    track: 'Compilers',
    sectorCode: 'SECTOR 05 // RUNTIME GC',
    title: 'Tri-Color Mark-and-Sweep GC',
    difficulty: 'Medium',
    xp: 140,
    summary: 'Trace reachable heap objects from GC roots and return all swept dead IDs (including reference cycles!).',
    description: [
      'Given a managed heap represented as a dictionary `heap` mapping `object_id -> list of child object_ids`, plus a list of `roots`, implement `sweep_garbage(heap, roots)`.',
      'Starting from `roots`, mark every reachable object using Tri-Color Breadth-First Search (White -> Gray -> Black).',
      'Return a sorted list of all unreachable White object IDs that get swept — automatically reclaiming cyclic garbage islands like `X <-> Y`!',
    ],
    examples: [
      'Input:  heap = {"A": ["B"], "B": [], "X": ["Y"], "Y": ["X"]}, roots = ["A"]\nOutput: ["X", "Y"]',
    ],
    radarHints: [
      'Only enqueue root IDs that actually exist in `heap`.',
      'Track visited (`marked`) nodes before pushing to the Gray queue so cycles like `A -> B -> A` never loop infinitely!',
      'Every key in `heap` NOT in `marked` is unreachable garbage.',
    ],
    languages: ['python', 'javascript', 'csharp', 'java'],
    starterCode: {
      python: `from collections import deque

def sweep_garbage(heap: dict[str, list[str]], roots: list[str]) -> list[str]:
    # Return sorted list of unreachable object IDs
    pass
`,
      javascript: `function sweepGarbage(heap, roots) {
  // Return sorted list of unreachable object IDs
  return [];
}
`,
      csharp: `using System;
using System.Collections.Generic;
using System.Linq;

public class Solution
{
    public string[] SweepGarbage(Dictionary<string, string[]> heap, string[] roots)
    {
        // Return sorted array of unreachable object IDs
        return Array.Empty<string>();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public String[] sweepGarbage(Map<String, List<String>> heap, List<String> roots) {
        // Return sorted array of unreachable object IDs
        return new String[0];
    }
}
`,
    },
    solutionCode: {
      python: `from collections import deque

def sweep_garbage(heap: dict[str, list[str]], roots: list[str]) -> list[str]:
    gray = deque(r for r in roots if r in heap)
    marked = set(gray)
    while gray:
        obj = gray.popleft()
        for child in heap.get(obj, []):
            if child in heap and child not in marked:
                marked.add(child)
                gray.append(child)
    return sorted(oid for oid in heap if oid not in marked)
`,
      javascript: `function sweepGarbage(heap, roots) {
  const queue = roots.filter(r => Object.prototype.hasOwnProperty.call(heap, r));
  const marked = new Set(queue);
  let head = 0;
  while (head < queue.length) {
    const obj = queue[head++];
    for (const child of (heap[obj] || [])) {
      if (Object.prototype.hasOwnProperty.call(heap, child) && !marked.has(child)) {
        marked.add(child);
        queue.push(child);
      }
    }
  }
  return Object.keys(heap).filter(k => !marked.has(k)).sort();
}
`,
      csharp: `using System;
using System.Collections.Generic;
using System.Linq;

public class Solution
{
    public string[] SweepGarbage(Dictionary<string, string[]> heap, string[] roots)
    {
        var gray = new Queue<string>();
        var marked = new HashSet<string>();

        foreach (var r in roots)
        {
            if (heap.ContainsKey(r) && marked.Add(r))
                gray.Enqueue(r);
        }

        while (gray.Count > 0)
        {
            var obj = gray.Dequeue();
            foreach (var child in heap[obj])
            {
                if (heap.ContainsKey(child) && marked.Add(child))
                    gray.Enqueue(child);
            }
        }

        return heap.Keys.Where(k => !marked.Contains(k)).OrderBy(k => k, StringComparer.Ordinal).ToArray();
    }
}
`,
      java: `import java.util.*;

public class Solution {
    public String[] sweepGarbage(Map<String, List<String>> heap, List<String> roots) {
        Deque<String> gray = new ArrayDeque<>();
        Set<String> marked = new HashSet<>();
        for (String r : roots) {
            if (heap.containsKey(r) && marked.add(r)) gray.offer(r);
        }
        while (!gray.isEmpty()) {
            String obj = gray.poll();
            for (String child : heap.getOrDefault(obj, List.of())) {
                if (heap.containsKey(child) && marked.add(child)) gray.offer(child);
            }
        }
        return heap.keySet().stream()
            .filter(k -> !marked.contains(k))
            .sorted()
            .toArray(String[]::new);
    }
}
`,
    },
    tests: [
      {
        name: 'Reclaims unreachable reference cycle X <-> Y',
        pyCheck: `sweep_garbage({"A":["B"],"B":[],"X":["Y"],"Y":["X"]}, ["A"])`,
        jsCheck: `sweepGarbage({"A":["B"],"B":[],"X":["Y"],"Y":["X"]}, ["A"])`,
        csCheck: `new Solution().SweepGarbage(new Dictionary<string, string[]> { ["A"] = new[] { "B" }, ["B"] = Array.Empty<string>(), ["X"] = new[] { "Y" }, ["Y"] = new[] { "X" } }, new[] { "A" })`,
        javaCheck: `new Solution().sweepGarbage(Map.of("A", List.of("B"), "B", List.of(), "X", List.of("Y"), "Y", List.of("X")), List.of("A"))`,
        expected: ['X', 'Y'],
      },
      {
        name: 'Handles live cycle reachable from root',
        pyCheck: `sweep_garbage({"A":["B"],"B":["A"],"Z":[]}, ["A"])`,
        jsCheck: `sweepGarbage({"A":["B"],"B":["A"],"Z":[]}, ["A"])`,
        csCheck: `new Solution().SweepGarbage(new Dictionary<string, string[]> { ["A"] = new[] { "B" }, ["B"] = new[] { "A" }, ["Z"] = Array.Empty<string>() }, new[] { "A" })`,
        javaCheck: `new Solution().sweepGarbage(Map.of("A", List.of("B"), "B", List.of("A"), "Z", List.of()), List.of("A"))`,
        expected: ['Z'],
      },
      {
        name: 'Empty roots sweeps entire heap',
        pyCheck: `sweep_garbage({"A":["B"],"B":[]}, [])`,
        jsCheck: `sweepGarbage({"A":["B"],"B":[]}, [])`,
        csCheck: `new Solution().SweepGarbage(new Dictionary<string, string[]> { ["A"] = new[] { "B" }, ["B"] = Array.Empty<string>() }, Array.Empty<string>())`,
        javaCheck: `new Solution().sweepGarbage(Map.of("A", List.of("B"), "B", List.of()), List.of())`,
        expected: ['A', 'B'],
      },
    ],
  },
  {
    id: 'db-sql-optimizer-join',
    episode: 'Ep. 60',
    youtubeVideoId: 'V990HTb87oA',
    track: 'Databases',
    sectorCode: 'SECTOR 06 // SQL OPTIMIZER',
    title: 'SQL Lab: Country Revenue Join + EXPLAIN',
    difficulty: 'Easy',
    xp: 120,
    summary: 'Write a clean aggregated SQL JOIN with Predicate Pushdown and inspect the live WASM EXPLAIN QUERY PLAN!',
    description: [
      'This lab runs on a **real in-browser SQLite WebAssembly database** and prints the live `EXPLAIN QUERY PLAN` for your query.',
      'Tables available: `users(id, name, country)` and `orders(id, user_id, total_cents)` (with index `idx_orders_uid` on `orders(user_id)`).',
      'Write a SQL query returning `(name, total_spent)` for all users in `country = \'JP\'` who have at least one order, ordered by `total_spent DESC`!',
    ],
    examples: [
      'Expected columns: name, total_spent\nOutput rows: [["Kenji", 14500], ["Hana", 8200]]',
    ],
    radarHints: [
      'Filter `WHERE u.country = \'JP\'` so the query planner shrinks the outer table before probing `idx_orders_uid`!',
      'Use `INNER JOIN orders o ON o.user_id = u.id` and `GROUP BY u.id, u.name`.',
      'Inspect the live `EXPLAIN QUERY PLAN` output in the console below to verify the index is used!',
    ],
    languages: ['sql'],
    sqlSetup: `
      CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, country TEXT);
      CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, total_cents INTEGER);
      CREATE INDEX idx_users_country ON users(country);
      CREATE INDEX idx_orders_uid ON orders(user_id);

      INSERT INTO users VALUES (1, 'Kenji', 'JP'), (2, 'Alice', 'US'), (3, 'Hana', 'JP'), (4, 'Sora', 'JP'), (5, 'Liam', 'UK');
      INSERT INTO orders VALUES
        (101, 1, 9500),
        (102, 1, 5000),
        (103, 2, 22000),
        (104, 3, 8200),
        (105, 5, 4100);
    `,
    starterCode: {
      sql: `-- Return (name, total_spent) for users in 'JP' with >= 1 order,
-- ordered by total_spent DESC.
SELECT u.name, SUM(o.total_cents) AS total_spent
FROM users u
JOIN orders o ON o.user_id = u.id
-- Add your filter, grouping, and ordering below!
`,
    },
    solutionCode: {
      sql: `SELECT u.name, SUM(o.total_cents) AS total_spent
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE u.country = 'JP'
GROUP BY u.id, u.name
ORDER BY total_spent DESC;
`,
    },
    tests: [
      {
        name: 'Returns JP customer totals sorted descending (excludes 0-order Sora)',
        expected: [
          ['Kenji', 14500],
          ['Hana', 8200],
        ],
        sqlOrderMatters: true,
      },
    ],
  },
  {
    id: 'db-sql-mvcc-snapshot',
    episode: 'Ep. 59',
    youtubeVideoId: 'e-RL-My3MD8',
    track: 'Databases',
    sectorCode: 'SECTOR 06 // MVCC ENGINE',
    title: 'SQL Lab: Query MVCC Snapshot Visibility',
    difficulty: 'Medium',
    xp: 150,
    summary: 'Apply Postgres xmin / xmax MVCC visibility rules directly in SQL to reconstruct Transaction #105\'s frozen snapshot!',
    description: [
      'A simulated PostgreSQL heap table `account_versions(account_id, balance, xmin, xmax)` stores multiple historical versions of rows (`xmax = 0` means not deleted/updated).',
      'Suppose **Transaction #105** takes a Snapshot where all transactions `<= 104` have committed **EXCEPT** active uncommitted transaction `102`.',
      'Write a SQL query returning `(account_id, balance)` visible to Transaction #105, ordered by `account_id ASC`!',
    ],
    examples: [
      'Visibility Rule:\n1) xmin <= 104 AND xmin != 102  (created by a tx committed in snapshot)\n2) xmax = 0 OR xmax > 104 OR xmax = 102  (NOT deleted by a tx committed in snapshot)',
    ],
    radarHints: [
      'Check creation visibility first: `xmin <= 104 AND xmin != 102`.',
      'Check deletion/update visibility second: `(xmax = 0 OR xmax > 104 OR xmax = 102)`.',
      'Notice how version 1 (`xmin=99, xmax=108`) stays visible to Tx #105 even though Tx #108 already updated the row!',
    ],
    languages: ['sql'],
    sqlSetup: `
      CREATE TABLE account_versions (
        tuple_id INTEGER PRIMARY KEY,
        account_id TEXT,
        balance INTEGER,
        xmin INTEGER,
        xmax INTEGER
      );
      INSERT INTO account_versions VALUES
        (1, 'ACC-1', 500,  99, 108),
        (2, 'ACC-1', 400, 108,   0),
        (3, 'ACC-2', 999, 102,   0),
        (4, 'ACC-3', 300,  95, 101),
        (5, 'ACC-3', 750, 101,   0),
        (6, 'ACC-4', 200,  90, 102);
    `,
    starterCode: {
      sql: `-- Return (account_id, balance) visible to Tx #105's Snapshot
-- Committed horizon: <= 104, excluding active uncommitted Tx 102!
SELECT account_id, balance
FROM account_versions
WHERE 1 = 1
ORDER BY account_id ASC;
`,
    },
    solutionCode: {
      sql: `SELECT account_id, balance
FROM account_versions
WHERE xmin <= 104
  AND xmin != 102
  AND (xmax = 0 OR xmax > 104 OR xmax = 102)
ORDER BY account_id ASC;
`,
    },
    tests: [
      {
        name: 'Reconstructs exact frozen MVCC snapshot for Tx #105',
        expected: [
          ['ACC-1', 500],
          ['ACC-3', 750],
          ['ACC-4', 200],
        ],
        sqlOrderMatters: true,
      },
    ],
  },
  ...ARRAY_PATTERN_LABS,
];
