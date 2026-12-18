import { AlgorithmCodeMap } from '../../types/algorithm';
import { buildCodeMap } from './builder';

export const PARADIGM_CODES: Record<string, AlgorithmCodeMap> = {
  'activity-selection': buildCodeMap({
    pseudocode: `procedure activitySelection(activities):
  sort activities ascending by finish time
  lastEnd ← -∞; selected ← []
  for each act in activities do
    if act.start >= lastEnd then
      selected.append(act); lastEnd ← act.end`,
    c: `void activitySelection(Act a[], int n) {
  sortByEnd(a, n); int lastEnd = -1;
  for (int i = 0; i < n; i++)
    if (a[i].start >= lastEnd) { print(a[i]); lastEnd = a[i].end; }
}`,
    cpp: `int activitySelection(vector<pair<int,int>>& a) {
  sort(a.begin(), a.end(), [](auto& x, auto& y){ return x.second < y.second; });
  int cnt = 0, lastEnd = -1;
  for (auto [s, e] : a) if (s >= lastEnd) { ++cnt; lastEnd = e; }
  return cnt;
}`,
    java: `int selectActivities(int[][] a) {
  Arrays.sort(a, Comparator.comparingInt(x -> x[1]));
  int cnt = 0, lastEnd = -1;
  for (int[] act : a) if (act[0] >= lastEnd) { cnt++; lastEnd = act[1]; }
  return cnt;
}`,
    python: `def activity_selection(acts: list[tuple[int, int]]):
  acts.sort(key=lambda x: x[1])
  sel, last_end = [], -1
  for s, e in acts:
    if s >= last_end: sel.append((s, e)); last_end = e
  return sel`,
    rust: `fn activity_selection(acts: &mut [(i32, i32)]) -> usize {
  acts.sort_by_key(|a| a.1);
  let (mut cnt, mut last_end) = (0, i32::MIN);
  for &(s, e) in acts.iter() { if s >= last_end { cnt += 1; last_end = e; } }
  cnt
}`,
    ts: `function activitySelection(acts: [number, number][]) {
  acts.sort((a, b) => a[1] - b[1]);
  let lastEnd = -Infinity;
  return acts.filter(([s, e]) => s >= lastEnd && ((lastEnd = e), true));
}`,
    go: `func activitySelection(acts [][2]int) int {
  sort.Slice(acts, func(i, j int) bool { return acts[i][1] < acts[j][1] })
  cnt, lastEnd := 0, -1
  for _, a := range acts { if a[0] >= lastEnd { cnt++; lastEnd = a[1] } }
  return cnt
}`,
    tags: { sort: [2], pick: [5, 6], skip: [5], done: [6] },
  }),

  'huffman-coding': buildCodeMap({
    pseudocode: `procedure huffman(freqs):
  pq ← MinHeap(leaf nodes)
  while |pq| > 1 do
    left ← pq.popMin(); right ← pq.popMin()
    pq.push(Node(left.freq + right.freq, left, right))
  return pq.popMin()`,
    c: `Node* huffman(char chars[], int freq[], int n) {
  MinHeap* h = createHeap(n);
  for (int i = 0; i < n; i++) insertHeap(h, newNode(chars[i], freq[i]));
  while (h->size > 1) {
    Node *l = popMin(h), *r = popMin(h);
    Node *p = newNode('#', l->freq + r->freq);
    p->left = l; p->right = r;
    insertHeap(h, p);
  }
  return popMin(h);
}`,
    cpp: `Node* huffman(vector<pair<char,int>>& freqs) {
  priority_queue<Node*, vector<Node*>, Cmp> pq;
  for (auto [c, f] : freqs) pq.push(new Node(c, f));
  while (pq.size() > 1) {
    auto l = pq.top(); pq.pop(); auto r = pq.top(); pq.pop();
    pq.push(new Node('#', l->freq + r->freq, l, r));
  }
  return pq.top();
}`,
    java: `Node huffman(PriorityQueue<Node> pq) {
  while (pq.size() > 1) {
    Node l = pq.poll(), r = pq.poll();
    pq.add(new Node(l.freq + r.freq, l, r));
  }
  return pq.poll();
}`,
    python: `import heapq
def huffman(freqs: list[tuple[int, str]]):
  pq = list(freqs); heapq.heapify(pq)
  while len(pq) > 1:
    l = heapq.heappop(pq); r = heapq.heappop(pq)
    heapq.heappush(pq, (l[0] + r[0], l, r))
  return pq[0]`,
    rust: `use std::collections::BinaryHeap;
use std::cmp::Reverse;
fn huffman_cost(freqs: &[i32]) -> i32 {
  let mut pq: BinaryHeap<Reverse<i32>> = freqs.iter().map(|&f| Reverse(f)).collect();
  let mut total = 0;
  while pq.len() > 1 {
    let (Reverse(a), Reverse(b)) = (pq.pop().unwrap(), pq.pop().unwrap());
    total += a + b;
    pq.push(Reverse(a + b));
  }
  total
}`,
    ts: `function huffman(nodes: { freq: number; left?: unknown; right?: unknown }[]) {
  const pq = [...nodes];
  while (pq.length > 1) {
    pq.sort((a, b) => a.freq - b.freq);
    const l = pq.shift()!, r = pq.shift()!;
    pq.push({ freq: l.freq + r.freq, left: l, right: r });
  }
  return pq[0];
}`,
    go: `func huffmanCost(freqs []int) int {
  pq := append([]int(nil), freqs...)
  total := 0
  for len(pq) > 1 {
    sort.Ints(pq)
    merged := pq[0] + pq[1]
    total += merged
    pq = append(pq[2:], merged)
  }
  return total
}`,
    tags: { init: [1, 2], merge: [4, 5] },
  }),

  'fractional-knapsack': buildCodeMap({
    pseudocode: `procedure fractionalKnapsack(items, W):
  sort items descending by (value / weight)
  profit ← 0
  for item in items do
    if item.w <= W then profit += item.v; W -= item.w
    else profit += item.v * (W / item.w); break
  return profit`,
    c: `double fractionalKnapsack(Item a[], int n, double W) {
  sortByRatioDesc(a, n); double profit = 0;
  for (int i = 0; i < n && W > 0; i++) {
    double take = min(W, a[i].w);
    profit += take * (a[i].v / a[i].w); W -= take;
  }
  return profit;
}`,
    cpp: `double fractionalKnapsack(vector<Item>& a, double W) {
  sort(a.begin(), a.end(), [](auto& x, auto& y){ return x.v/x.w > y.v/y.w; });
  double profit = 0;
  for (auto& it : a) {
    double take = min(W, it.w);
    profit += take * (it.v / it.w); W -= take;
  }
  return profit;
}`,
    java: `double fractionalKnapsack(Item[] a, double W) {
  Arrays.sort(a, (x, y) -> Double.compare(y.v / y.w, x.v / x.w));
  double profit = 0;
  for (Item it : a) {
    double take = Math.min(W, it.w);
    profit += take * (it.v / it.w); W -= take;
  }
  return profit;
}`,
    python: `def fractional_knapsack(items, W):
  items.sort(key=lambda x: x[1] / x[0], reverse=True)
  profit = 0.0
  for w, v in items:
    take = min(W, w)
    profit += take * (v / w); W -= take
  return profit`,
    rust: `fn fractional_knapsack(items: &mut [(f64, f64)], mut cap: f64) -> f64 {
  items.sort_by(|a, b| (b.1 / b.0).partial_cmp(&(a.1 / a.0)).unwrap());
  let mut profit = 0.0;
  for &(w, v) in items.iter() { let t = cap.min(w); profit += t * (v / w); cap -= t; }
  profit
}`,
    ts: `function fractionalKnapsack(items: { w: number; v: number }[], W: number): number {
  items.sort((a, b) => b.v / b.w - a.v / a.w);
  let profit = 0;
  for (const it of items) {
    const take = Math.min(W, it.w);
    profit += take * (it.v / it.w); W -= take;
  }
  return profit;
}`,
    go: `func fractionalKnapsack(items [][2]float64, W float64) float64 {
  sort.Slice(items, func(i, j int) bool { return items[i][1]/items[i][0] > items[j][1]/items[j][0] })
  profit := 0.0
  for _, it := range items { t := math.Min(W, it[0]); profit += t * (it[1]/it[0]); W -= t }
  return profit
}`,
    tags: { sort: [2], 'take-full': [5], 'take-frac': [6] },
  }),

  'job-sequencing': buildCodeMap({
    pseudocode: `procedure jobSequencing(jobs, maxD):
  sort jobs descending by profit
  slots ← array[1..maxD] of null
  for job in jobs do
    for t ← min(maxD, job.deadline) downto 1 do
      if slots[t] is null then slots[t] ← job; break`,
    c: `int jobSequencing(Job jobs[], int n, int maxD) {
  sortByProfitDesc(jobs, n);
  int slot[maxD + 1], profit = 0;
  for (int i = 0; i <= maxD; i++) slot[i] = -1;
  for (int i = 0; i < n; i++) {
    int limit = jobs[i].deadline < maxD ? jobs[i].deadline : maxD;
    for (int t = limit; t >= 1; t--)
      if (slot[t] == -1) { slot[t] = jobs[i].id; profit += jobs[i].profit; break; }
  }
  return profit;
}`,
    cpp: `int jobSequencing(vector<Job>& jobs, int maxD) {
  sort(jobs.begin(), jobs.end(), [](auto& a, auto& b){ return a.profit > b.profit; });
  vector<int> slot(maxD + 1, -1); int profit = 0;
  for (auto& j : jobs)
    for (int t = min(maxD, j.deadline); t >= 1; --t)
      if (slot[t] == -1) { slot[t] = j.id; profit += j.profit; break; }
  return profit;
}`,
    java: `int jobSequencing(Job[] jobs, int maxD) {
  Arrays.sort(jobs, (a, b) -> b.profit - a.profit);
  boolean[] used = new boolean[maxD + 1]; int profit = 0;
  for (Job j : jobs)
    for (int t = Math.min(maxD, j.deadline); t >= 1; t--)
      if (!used[t]) { used[t] = true; profit += j.profit; break; }
  return profit;
}`,
    python: `def job_sequencing(jobs, max_d):
  jobs.sort(key=lambda j: j[2], reverse=True)
  slots = [None] * max_d; profit = 0
  for jid, d, p in jobs:
    for t in range(min(max_d, d) - 1, -1, -1):
      if slots[t] is None: slots[t] = jid; profit += p; break
  return profit`,
    rust: `fn job_sequencing(jobs: &mut [(usize, usize, i32)], max_d: usize) -> i32 {
  jobs.sort_by(|a, b| b.2.cmp(&a.2));
  let mut slots = vec![None; max_d]; let mut profit = 0;
  for &(id, d, p) in jobs.iter() {
    for t in (0..max_d.min(d)).rev() {
      if slots[t].is_none() { slots[t] = Some(id); profit += p; break; }
    }
  }
  profit
}`,
    ts: `function jobSequencing(jobs: { id: string; d: number; p: number }[], maxD: number) {
  jobs.sort((a, b) => b.p - a.p);
  const slots: (string | null)[] = new Array(maxD).fill(null);
  for (const j of jobs)
    for (let t = Math.min(maxD, j.d) - 1; t >= 0; t--)
      if (!slots[t]) { slots[t] = j.id; break; }
  return slots;
}`,
    go: `func jobSequencing(jobs [][3]int, maxD int) int {
  sort.Slice(jobs, func(i, j int) bool { return jobs[i][2] > jobs[j][2] })
  slots := make([]int, maxD+1); profit := 0
  for _, j := range jobs {
    for t := min(maxD, j[1]); t >= 1; t-- {
      if slots[t] == 0 { slots[t] = j[0]; profit += j[2]; break }
    }
  }
  return profit
}`,
    tags: { sort: [2], schedule: [5, 6], skip: [5], done: [6] },
  }),

  'knapsack-01': buildCodeMap({
    pseudocode: `procedure knapsack01(w, v, n, W):
  dp[0..n][0..W] ← 0
  for i ← 1 to n do
    for cap ← 1 to W do
      if w[i-1] <= cap then
        dp[i][cap] ← max(dp[i-1][cap], v[i-1] + dp[i-1][cap - w[i-1]])
      else dp[i][cap] ← dp[i-1][cap]
  return dp[n][W]`,
    c: `int knapsack(int w[], int v[], int n, int W) {
  int dp[n + 1][W + 1]; memset(dp, 0, sizeof(dp));
  for (int i = 1; i <= n; i++)
    for (int c = 1; c <= W; c++)
      dp[i][c] = (w[i-1] <= c) ? max(dp[i-1][c], v[i-1] + dp[i-1][c-w[i-1]]) : dp[i-1][c];
  return dp[n][W];
}`,
    cpp: `int knapsack(vector<int>& w, vector<int>& v, int W) {
  int n = w.size(); vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));
  for (int i = 1; i <= n; ++i)
    for (int c = 1; c <= W; ++c)
      dp[i][c] = (w[i-1] <= c) ? max(dp[i-1][c], v[i-1] + dp[i-1][c-w[i-1]]) : dp[i-1][c];
  return dp[n][W];
}`,
    java: `int knapsack(int[] w, int[] v, int W) {
  int n = w.length; int[][] dp = new int[n + 1][W + 1];
  for (int i = 1; i <= n; i++)
    for (int c = 1; c <= W; c++)
      dp[i][c] = (w[i-1] <= c) ? Math.max(dp[i-1][c], v[i-1] + dp[i-1][c-w[i-1]]) : dp[i-1][c];
  return dp[n][W];
}`,
    python: `def knapsack(w, v, W):
  n = len(w); dp = [[0]*(W + 1) for _ in range(n + 1)]
  for i in range(1, n + 1):
    for c in range(1, W + 1):
      dp[i][c] = max(dp[i-1][c], v[i-1] + dp[i-1][c-w[i-1]]) if w[i-1] <= c else dp[i-1][c]
  return dp[n][W]`,
    rust: `fn knapsack(w: &[usize], v: &[i32], cap: usize) -> i32 {
  let mut dp = vec![vec![0; cap + 1]; w.len() + 1];
  for i in 1..=w.len() {
    for c in 1..=cap {
      dp[i][c] = if w[i-1] <= c { dp[i-1][c].max(v[i-1] + dp[i-1][c - w[i-1]]) } else { dp[i-1][c] };
    }
  }
  dp[w.len()][cap]
}`,
    ts: `function knapsack01(w: number[], v: number[], W: number): number {
  const dp = Array.from({ length: w.length + 1 }, () => new Array(W + 1).fill(0));
  for (let i = 1; i <= w.length; i++)
    for (let c = 1; c <= W; c++)
      dp[i][c] = w[i - 1] <= c ? Math.max(dp[i - 1][c], v[i - 1] + dp[i - 1][c - w[i - 1]]) : dp[i - 1][c];
  return dp[w.length][W];
}`,
    go: `func knapsack01(w, v []int, W int) int {
  dp := make([][]int, len(w)+1)
  for i := range dp { dp[i] = make([]int, W+1) }
  for i := 1; i <= len(w); i++ {
    for c := 1; c <= W; c++ {
      dp[i][c] = dp[i-1][c]
      if w[i-1] <= c { dp[i][c] = max(dp[i][c], v[i-1]+dp[i-1][c-w[i-1]]) }
    }
  }
  return dp[len(w)][W]
}`,
    tags: { init: [1, 2], transition: [5, 6, 7], done: [8] },
  }),

  'lcs': buildCodeMap({
    pseudocode: `procedure LCS(A, B):
  dp[0..m][0..n] ← 0
  for i ← 1 to m do
    for j ← 1 to n do
      if A[i-1] == B[j-1] then dp[i][j] ← 1 + dp[i-1][j-1]
      else dp[i][j] ← max(dp[i-1][j], dp[i][j-1])
  return dp[m][n]`,
    c: `int lcs(char* a, char* b) {
  int m = strlen(a), n = strlen(b), dp[m+1][n+1];
  memset(dp, 0, sizeof(dp));
  for (int i = 1; i <= m; i++)
    for (int j = 1; j <= n; j++)
      dp[i][j] = (a[i-1] == b[j-1]) ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1]);
  return dp[m][n];
}`,
    cpp: `int lcs(string a, string b) {
  int m = a.size(), n = b.size(); vector<vector<int>> dp(m+1, vector<int>(n+1, 0));
  for (int i = 1; i <= m; ++i)
    for (int j = 1; j <= n; ++j)
      dp[i][j] = (a[i-1] == b[j-1]) ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1]);
  return dp[m][n];
}`,
    java: `int lcs(String a, String b) {
  int m = a.length(), n = b.length(); int[][] dp = new int[m+1][n+1];
  for (int i = 1; i <= m; i++)
    for (int j = 1; j <= n; j++)
      dp[i][j] = (a.charAt(i-1) == b.charAt(j-1)) ? 1 + dp[i-1][j-1] : Math.max(dp[i-1][j], dp[i][j-1]);
  return dp[m][n];
}`,
    python: `def lcs(a: str, b: str) -> int:
  m, n = len(a), len(b); dp = [[0]*(n+1) for _ in range(m+1)]
  for i in range(1, m+1):
    for j in range(1, n+1):
      dp[i][j] = 1 + dp[i-1][j-1] if a[i-1] == b[j-1] else max(dp[i-1][j], dp[i][j-1])
  return dp[m][n]`,
    rust: `fn lcs(a: &[u8], b: &[u8]) -> usize {
  let mut dp = vec![vec![0; b.len() + 1]; a.len() + 1];
  for i in 1..=a.len() {
    for j in 1..=b.len() {
      dp[i][j] = if a[i-1] == b[j-1] { 1 + dp[i-1][j-1] } else { dp[i-1][j].max(dp[i][j-1]) };
    }
  }
  dp[a.len()][b.len()]
}`,
    ts: `function lcs(a: string, b: string): number {
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? 1 + dp[i - 1][j - 1] : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[a.length][b.length];
}`,
    go: `func lcs(a, b string) int {
  dp := make([][]int, len(a)+1)
  for i := range dp { dp[i] = make([]int, len(b)+1) }
  for i := 1; i <= len(a); i++ {
    for j := 1; j <= len(b); j++ {
      if a[i-1] == b[j-1] { dp[i][j] = 1 + dp[i-1][j-1] } else { dp[i][j] = max(dp[i-1][j], dp[i][j-1]) }
    }
  }
  return dp[len(a)][len(b)]
}`,
    tags: { init: [1, 2], match: [5], mismatch: [6], done: [7] },
  }),

  'matrix-chain': buildCodeMap({
    pseudocode: `procedure matrixChain(p):
  for L ← 2 to n do
    for i ← 0 to n - L do
      j ← i + L - 1; dp[i][j] ← ∞
      for k ← i to j - 1 do
        dp[i][j] ← min(dp[i][j], dp[i][k] + dp[k+1][j] + p[i]*p[k+1]*p[j+1])`,
    c: `int matrixChain(int p[], int len) {
  int n = len - 1, dp[n][n];
  for (int i = 0; i < n; i++) dp[i][i] = 0;
  for (int L = 2; L <= n; L++)
    for (int i = 0; i <= n - L; i++) {
      int j = i + L - 1; dp[i][j] = INT_MAX;
      for (int k = i; k < j; k++) {
        int q = dp[i][k] + dp[k+1][j] + p[i] * p[k+1] * p[j+1];
        if (q < dp[i][j]) dp[i][j] = q;
      }
    }
  return dp[0][n - 1];
}`,
    cpp: `int matrixChain(vector<int>& p) {
  int n = p.size() - 1; vector<vector<int>> dp(n, vector<int>(n, 0));
  for (int L = 2; L <= n; ++L)
    for (int i = 0; i <= n - L; ++i) {
      int j = i + L - 1; dp[i][j] = INT_MAX;
      for (int k = i; k < j; ++k)
        dp[i][j] = min(dp[i][j], dp[i][k] + dp[k+1][j] + p[i]*p[k+1]*p[j+1]);
    }
  return dp[0][n-1];
}`,
    java: `int matrixChain(int[] p) {
  int n = p.length - 1; int[][] dp = new int[n][n];
  for (int L = 2; L <= n; L++)
    for (int i = 0; i <= n - L; i++) {
      int j = i + L - 1; dp[i][j] = Integer.MAX_VALUE;
      for (int k = i; k < j; k++)
        dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k+1][j] + p[i]*p[k+1]*p[j+1]);
    }
  return dp[0][n-1];
}`,
    python: `def matrix_chain(p: list[int]) -> int:
  n = len(p) - 1; dp = [[0]*n for _ in range(n)]
  for L in range(2, n + 1):
    for i in range(n - L + 1):
      j = i + L - 1; dp[i][j] = float('inf')
      for k in range(i, j):
        dp[i][j] = min(dp[i][j], dp[i][k] + dp[k+1][j] + p[i]*p[k+1]*p[j+1])
  return dp[0][n-1]`,
    rust: `fn matrix_chain(p: &[i32]) -> i32 {
  let n = p.len() - 1;
  let mut dp = vec![vec![0; n]; n];
  for l in 2..=n {
    for i in 0..=n - l {
      let j = i + l - 1; dp[i][j] = i32::MAX;
      for k in i..j {
        dp[i][j] = dp[i][j].min(dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1]);
      }
    }
  }
  dp[0][n - 1]
}`,
    ts: `function matrixChain(p: number[]): number {
  const n = p.length - 1, dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let L = 2; L <= n; L++)
    for (let i = 0; i <= n - L; i++) {
      const j = i + L - 1; dp[i][j] = Infinity;
      for (let k = i; k < j; k++)
        dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1]);
    }
  return dp[0][n - 1];
}`,
    go: `func matrixChain(p []int) int {
  n := len(p) - 1
  dp := make([][]int, n)
  for i := range dp { dp[i] = make([]int, n) }
  for L := 2; L <= n; L++ {
    for i := 0; i <= n-L; i++ {
      j := i + L - 1; dp[i][j] = math.MaxInt
      for k := i; k < j; k++ {
        dp[i][j] = min(dp[i][j], dp[i][k]+dp[k+1][j]+p[i]*p[k+1]*p[j+1])
      }
    }
  }
  return dp[0][n-1]
}`,
    tags: { init: [1], split: [5, 6], done: [6] },
  }),

  'edit-distance': buildCodeMap({
    pseudocode: `procedure editDistance(A, B):
  for i ← 0 to m: dp[i][0] ← i
  for j ← 0 to n: dp[0][j] ← j
  for i ← 1 to m, j ← 1 to n do
    if A[i-1] == B[j-1] then dp[i][j] ← dp[i-1][j-1]
    else dp[i][j] ← 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])`,
    c: `int editDistance(const char* a, const char* b) {
  int m = strlen(a), n = strlen(b), dp[m+1][n+1];
  for (int i = 0; i <= m; i++) dp[i][0] = i;
  for (int j = 0; j <= n; j++) dp[0][j] = j;
  for (int i = 1; i <= m; i++)
    for (int j = 1; j <= n; j++) {
      int rep = dp[i-1][j-1], ins = dp[i][j-1], del = dp[i-1][j];
      int best = rep < ins ? (rep < del ? rep : del) : (ins < del ? ins : del);
      dp[i][j] = (a[i-1] == b[j-1]) ? rep : 1 + best;
    }
  return dp[m][n];
}`,
    cpp: `int editDistance(string a, string b) {
  int m = a.size(), n = b.size(); vector<vector<int>> dp(m+1, vector<int>(n+1));
  for (int i = 0; i <= m; ++i) dp[i][0] = i;
  for (int j = 0; j <= n; ++j) dp[0][j] = j;
  for (int i = 1; i <= m; ++i)
    for (int j = 1; j <= n; ++j)
      dp[i][j] = (a[i-1] == b[j-1]) ? dp[i-1][j-1] : 1 + min({dp[i-1][j], dp[i][j-1], dp[i-1][j-1]});
  return dp[m][n];
}`,
    java: `int editDistance(String a, String b) {
  int m = a.length(), n = b.length(); int[][] dp = new int[m+1][n+1];
  for (int i = 0; i <= m; i++) dp[i][0] = i;
  for (int j = 0; j <= n; j++) dp[0][j] = j;
  for (int i = 1; i <= m; i++)
    for (int j = 1; j <= n; j++)
      dp[i][j] = (a.charAt(i-1) == b.charAt(j-1)) ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j-1], Math.min(dp[i-1][j], dp[i][j-1]));
  return dp[m][n];
}`,
    python: `def edit_distance(a: str, b: str) -> int:
  m, n = len(a), len(b)
  dp = [[i if j == 0 else j if i == 0 else 0 for j in range(n+1)] for i in range(m+1)]
  for i in range(1, m+1):
    for j in range(1, n+1):
      dp[i][j] = dp[i-1][j-1] if a[i-1] == b[j-1] else 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
  return dp[m][n]`,
    rust: `fn edit_distance(a: &[u8], b: &[u8]) -> usize {
  let (m, n) = (a.len(), b.len());
  let mut dp = vec![vec![0; n + 1]; m + 1];
  for i in 0..=m { dp[i][0] = i; }
  for j in 0..=n { dp[0][j] = j; }
  for i in 1..=m {
    for j in 1..=n {
      dp[i][j] = if a[i - 1] == b[j - 1] { dp[i - 1][j - 1] }
      else { 1 + dp[i - 1][j].min(dp[i][j - 1]).min(dp[i - 1][j - 1]) };
    }
  }
  dp[m][n]
}`,
    ts: `function editDistance(a: string, b: string): number {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
  return dp[m][n];
}`,
    go: `func editDistance(a, b string) int {
  m, n := len(a), len(b)
  dp := make([][]int, m+1)
  for i := range dp { dp[i] = make([]int, n+1); dp[i][0] = i }
  for j := 0; j <= n; j++ { dp[0][j] = j }
  for i := 1; i <= m; i++ {
    for j := 1; j <= n; j++ {
      if a[i-1] == b[j-1] { dp[i][j] = dp[i-1][j-1] } else { dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) }
    }
  }
  return dp[m][n]
}`,
    tags: { init: [2, 3], same: [5], edit: [6], done: [6] },
  }),

  'coin-change': buildCodeMap({
    pseudocode: `procedure coinChange(coins, amount):
  dp[0..amount] ← ∞; dp[0] ← 0
  for a ← 1 to amount do
    for c in coins do
      if a - c >= 0 then dp[a] ← min(dp[a], 1 + dp[a - c])
  return dp[amount]`,
    c: `int coinChange(int coins[], int k, int amount) {
  int dp[amount + 1]; for (int i = 1; i <= amount; i++) dp[i] = 1e9; dp[0] = 0;
  for (int a = 1; a <= amount; a++)
    for (int i = 0; i < k; i++)
      if (a >= coins[i] && dp[a - coins[i]] + 1 < dp[a]) dp[a] = dp[a - coins[i]] + 1;
  return dp[amount] >= 1e9 ? -1 : dp[amount];
}`,
    cpp: `int coinChange(vector<int>& coins, int amount) {
  vector<int> dp(amount + 1, 1e9); dp[0] = 0;
  for (int a = 1; a <= amount; ++a)
    for (int c : coins) if (a >= c) dp[a] = min(dp[a], 1 + dp[a - c]);
  return dp[amount] >= 1e9 ? -1 : dp[amount];
}`,
    java: `int coinChange(int[] coins, int amount) {
  int[] dp = new int[amount + 1]; Arrays.fill(dp, amount + 1); dp[0] = 0;
  for (int a = 1; a <= amount; a++)
    for (int c : coins) if (a >= c) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
  return dp[amount] > amount ? -1 : dp[amount];
}`,
    python: `def coin_change(coins: list[int], amount: int) -> int:
  dp = [float('inf')] * (amount + 1); dp[0] = 0
  for a in range(1, amount + 1):
    for c in coins:
      if a >= c: dp[a] = min(dp[a], 1 + dp[a - c])
  return -1 if dp[amount] == float('inf') else dp[amount]`,
    rust: `fn coin_change(coins: &[usize], amount: usize) -> i32 {
  let mut dp = vec![i32::MAX / 2; amount + 1]; dp[0] = 0;
  for a in 1..=amount {
    for &c in coins { if a >= c { dp[a] = dp[a].min(1 + dp[a - c]); } }
  }
  if dp[amount] >= i32::MAX / 2 { -1 } else { dp[amount] }
}`,
    ts: `function coinChange(coins: number[], amount: number): number {
  const dp = new Array(amount + 1).fill(Infinity); dp[0] = 0;
  for (let a = 1; a <= amount; a++)
    for (const c of coins) if (a >= c) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
    go: `func coinChange(coins []int, amount int) int {
  dp := make([]int, amount+1); for i := 1; i <= amount; i++ { dp[i] = amount + 1 }
  for a := 1; a <= amount; a++ {
    for _, c := range coins { if a >= c { dp[a] = min(dp[a], 1+dp[a-c]) } }
  }
  if dp[amount] > amount { return -1 }; return dp[amount]
}`,
    tags: { init: [1, 2], transition: [4, 5], done: [6] },
  }),

  'n-queens': buildCodeMap({
    pseudocode: `procedure solveNQueens(row):
  if row == N then return FOUND
  for col ← 0 to N - 1 do
    if isSafe(row, col) then
      board[row][col] ← QUEEN
      if solveNQueens(row + 1) then return true
      board[row][col] ← EMPTY  // backtrack`,
    c: `bool solve(int row, int N) {
  if (row == N) return true;
  for (int col = 0; col < N; col++)
    if (isSafe(row, col)) {
      board[row][col] = 1;
      if (solve(row + 1, N)) return true;
      board[row][col] = 0;
    }
  return false;
}`,
    cpp: `bool solve(int row, int N) {
  if (row == N) return true;
  for (int c = 0; c < N; ++c) {
    if (safe(row, c)) {
      grid[row][c] = 'Q';
      if (solve(row + 1, N)) return true;
      grid[row][c] = '.';
    }
  }
  return false;
}`,
    java: `boolean solve(int row, int N) {
  if (row == N) return true;
  for (int c = 0; c < N; c++) {
    if (isSafe(row, c)) {
      board[row][c] = 'Q';
      if (solve(row + 1, N)) return true;
      board[row][c] = '.';
    }
  }
  return false;
}`,
    python: `def solve(row: int, N: int) -> bool:
  if row == N: return True
  for col in range(N):
    if is_safe(row, col):
      board[row][col] = 'Q'
      if solve(row + 1, N): return True
      board[row][col] = '.'
  return False`,
    rust: `fn solve(row: usize, n: usize, board: &mut Vec<Vec<bool>>) -> bool {
  if row == n { return true; }
  for col in 0..n {
    if is_safe(row, col, board) {
      board[row][col] = true;
      if solve(row + 1, n, board) { return true; }
      board[row][col] = false;
    }
  }
  false
}`,
    ts: `function solveNQueens(row: number, N: number): boolean {
  if (row === N) return true;
  for (let col = 0; col < N; col++) {
    if (isSafe(row, col)) {
      board[row][col] = 'Q';
      if (solveNQueens(row + 1, N)) return true;
      board[row][col] = null;
    }
  }
  return false;
}`,
    go: `func solve(row, N int) bool {
  if row == N { return true }
  for col := 0; col < N; col++ {
    if isSafe(row, col) {
      board[row][col] = 'Q'
      if solve(row+1, N) { return true }
      board[row][col] = '.'
    }
  }
  return false
}`,
    tags: { init: [1], conflict: [4], place: [5, 6], backtrack: [7], done: [2] },
  }),

  'sudoku-solver': buildCodeMap({
    pseudocode: `procedure solveSudoku(grid):
  find empty cell (r, c); if none return true
  for d ← 1 to N do
    if isValid(grid, r, c, d) then
      grid[r][c] ← d
      if solveSudoku(grid) then return true
      grid[r][c] ← EMPTY
  return false`,
    c: `bool solveSudoku(int g[N][N]) {
  for (int r = 0; r < N; r++) for (int c = 0; c < N; c++) if (g[r][c] == 0) {
    for (int d = 1; d <= N; d++) if (isValid(g, r, c, d)) {
      g[r][c] = d;
      if (solveSudoku(g)) return true;
      g[r][c] = 0;
    }
    return false;
  }
  return true;
}`,
    cpp: `bool solveSudoku(vector<vector<int>>& g) {
  for (int r = 0; r < N; ++r) for (int c = 0; c < N; ++c) if (!g[r][c]) {
    for (int d = 1; d <= N; ++d) if (valid(g, r, c, d)) {
      g[r][c] = d; if (solveSudoku(g)) return true; g[r][c] = 0;
    }
    return false;
  }
  return true;
}`,
    java: `boolean solveSudoku(int[][] g) {
  for (int r = 0; r < N; r++) for (int c = 0; c < N; c++) if (g[r][c] == 0) {
    for (int d = 1; d <= N; d++) if (isValid(g, r, c, d)) {
      g[r][c] = d;
      if (solveSudoku(g)) return true;
      g[r][c] = 0;
    }
    return false;
  }
  return true;
}`,
    python: `def solve_sudoku(grid):
  for r in range(N):
    for c in range(N):
      if grid[r][c] == 0:
        for d in range(1, N + 1):
          if valid(grid, r, c, d):
            grid[r][c] = d
            if solve_sudoku(grid): return True
            grid[r][c] = 0
        return False
  return True`,
    rust: `fn solve_sudoku(g: &mut Vec<Vec<u8>>) -> bool {
  let n = g.len();
  for r in 0..n {
    for c in 0..n {
      if g[r][c] == 0 {
        for d in 1..=(n as u8) {
          if is_valid(g, r, c, d) {
            g[r][c] = d;
            if solve_sudoku(g) { return true; }
            g[r][c] = 0;
          }
        }
        return false;
      }
    }
  }
  true
}`,
    ts: `function solveSudoku(grid: (number | null)[][]): boolean {
  const N = grid.length;
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++)
      if (grid[r][c] === null) {
        for (let d = 1; d <= N; d++)
          if (isValid(grid, r, c, d)) {
            grid[r][c] = d;
            if (solveSudoku(grid)) return true;
            grid[r][c] = null;
          }
        return false;
      }
  return true;
}`,
    go: `func solveSudoku(g [][]int) bool {
  N := len(g)
  for r := 0; r < N; r++ {
    for c := 0; c < N; c++ {
      if g[r][c] == 0 {
        for d := 1; d <= N; d++ {
          if isValid(g, r, c, d) {
            g[r][c] = d
            if solveSudoku(g) { return true }
            g[r][c] = 0
          }
        }
        return false
      }
    }
  }
  return true
}`,
    tags: { init: [1], try: [4, 5], backtrack: [7], done: [2] },
  }),

  'graph-coloring': buildCodeMap({
    pseudocode: `procedure graphColor(v, m):
  if v == V then return true
  for c ← 1 to m do
    if no neighbor of v has color c then
      color[v] ← c
      if graphColor(v + 1, m) then return true
      color[v] ← 0`,
    c: `bool colorGraph(int v, int V, int m, int adj[V][V], int col[]) {
  if (v == V) return true;
  for (int c = 1; c <= m; c++) {
    bool ok = true;
    for (int u = 0; u < V; u++) if (adj[v][u] && col[u] == c) { ok = false; break; }
    if (ok) { col[v] = c; if (colorGraph(v + 1, V, m, adj, col)) return true; col[v] = 0; }
  }
  return false;
}`,
    cpp: `bool colorGraph(int v, int m) {
  if (v == V) return true;
  for (int c = 1; c <= m; ++c) if (safe(v, c)) {
    col[v] = c; if (colorGraph(v + 1, m)) return true; col[v] = 0;
  }
  return false;
}`,
    java: `boolean colorGraph(int v, int m, List<List<Integer>> adj, int[] col) {
  if (v == adj.size()) return true;
  for (int c = 1; c <= m; c++) {
    boolean ok = true;
    for (int u : adj.get(v)) if (col[u] == c) { ok = false; break; }
    if (ok) { col[v] = c; if (colorGraph(v + 1, m, adj, col)) return true; col[v] = 0; }
  }
  return false;
}`,
    python: `def color_graph(v: int, m: int) -> bool:
  if v == V: return True
  for c in range(1, m + 1):
    if all(col[u] != c for u in adj[v]):
      col[v] = c
      if color_graph(v + 1, m): return True
      col[v] = 0
  return False`,
    rust: `fn color_graph(v: usize, m: usize, adj: &[Vec<usize>], col: &mut [usize]) -> bool {
  if v == adj.len() { return true; }
  for c in 1..=m {
    if adj[v].iter().all(|&u| col[u] != c) {
      col[v] = c;
      if color_graph(v + 1, m, adj, col) { return true; }
      col[v] = 0;
    }
  }
  false
}`,
    ts: `function colorGraph(v: number, m: number, adj: number[][], col: number[]): boolean {
  if (v === adj.length) return true;
  for (let c = 1; c <= m; c++) {
    if (adj[v].every((u) => col[u] !== c)) {
      col[v] = c;
      if (colorGraph(v + 1, m, adj, col)) return true;
      col[v] = 0;
    }
  }
  return false;
}`,
    go: `func colorGraph(v, m int, adj [][]int, col []int) bool {
  if v == len(adj) { return true }
  for c := 1; c <= m; c++ {
    ok := true
    for _, u := range adj[v] { if col[u] == c { ok = false; break } }
    if ok { col[v] = c; if colorGraph(v+1, m, adj, col) { return true }; col[v] = 0 }
  }
  return false
}`,
    tags: { init: [1], conflict: [4], assign: [5, 6], backtrack: [7], done: [2] },
  }),

  'subset-sum': buildCodeMap({
    pseudocode: `procedure subsetSum(nums, T):
  dp[0..n][0] ← true
  for i ← 1 to n, s ← 1 to T do
    dp[i][s] ← dp[i-1][s] or (s >= nums[i-1] and dp[i-1][s - nums[i-1]])
  return dp[n][T]`,
    c: `bool subsetSum(int nums[], int n, int T) {
  bool dp[T + 1]; memset(dp, 0, sizeof(dp)); dp[0] = true;
  for (int i = 0; i < n; i++)
    for (int s = T; s >= nums[i]; s--) dp[s] = dp[s] || dp[s - nums[i]];
  return dp[T];
}`,
    cpp: `bool subsetSum(vector<int>& nums, int T) {
  vector<bool> dp(T + 1, false); dp[0] = true;
  for (int x : nums) for (int s = T; s >= x; --s) dp[s] = dp[s] || dp[s - x];
  return dp[T];
}`,
    java: `boolean subsetSum(int[] nums, int T) {
  boolean[] dp = new boolean[T + 1]; dp[0] = true;
  for (int x : nums) for (int s = T; s >= x; s--) dp[s] |= dp[s - x];
  return dp[T];
}`,
    python: `def subset_sum(nums: list[int], T: int) -> bool:
  dp = [True] + [False] * T
  for x in nums:
    for s in range(T, x - 1, -1): dp[s] = dp[s] or dp[s - x]
  return dp[T]`,
    rust: `fn subset_sum(nums: &[usize], t: usize) -> bool {
  let mut dp = vec![false; t + 1]; dp[0] = true;
  for &x in nums { for s in (x..=t).rev() { dp[s] |= dp[s - x]; } }
  dp[t]
}`,
    ts: `function subsetSum(nums: number[], T: number): boolean {
  const dp = new Array(T + 1).fill(false); dp[0] = true;
  for (const x of nums) for (let s = T; s >= x; s--) dp[s] ||= dp[s - x];
  return dp[T];
}`,
    go: `func subsetSum(nums []int, T int) bool {
  dp := make([]bool, T+1); dp[0] = true
  for _, x := range nums { for s := T; s >= x; s-- { dp[s] = dp[s] || dp[s-x] } }
  return dp[T]
}`,
    tags: { init: [1, 2], step: [3, 4], done: [5] },
  }),

  'tsp-bnb': buildCodeMap({
    pseudocode: `procedure tspBnB(path, curCost):
  if |path| == N then updateBest(curCost + cost[last][0]); return
  for next unvisited city do
    lb ← curCost + cost[last][next] + minOutgoingBound
    if lb >= bestCost then PRUNE
    else tspBnB(path + [next], curCost + cost[last][next])`,
    c: `void tspBnB(int pos, int count, int curCost, int N, int cost[N][N], bool vis[], int *best) {
  if (count == N) {
    int total = curCost + cost[pos][0];
    if (total < *best) *best = total;
    return;
  }
  for (int nxt = 0; nxt < N; nxt++) {
    if (!vis[nxt]) {
      int lb = curCost + cost[pos][nxt];
      if (lb < *best) {
        vis[nxt] = true;
        tspBnB(nxt, count + 1, lb, N, cost, vis, best);
        vis[nxt] = false;
      }
    }
  }
}`,
    cpp: `void tspBnB(int pos, int cnt, int curCost, vector<vector<int>>& cost, vector<bool>& vis, int& best) {
  int N = cost.size();
  if (cnt == N) { best = min(best, curCost + cost[pos][0]); return; }
  for (int nxt = 0; nxt < N; ++nxt) {
    if (!vis[nxt] && curCost + cost[pos][nxt] < best) {
      vis[nxt] = true;
      tspBnB(nxt, cnt + 1, curCost + cost[pos][nxt], cost, vis, best);
      vis[nxt] = false;
    }
  }
}`,
    java: `void tspBnB(int pos, int cnt, int curCost, int[][] cost, boolean[] vis, int[] best) {
  int N = cost.length;
  if (cnt == N) { best[0] = Math.min(best[0], curCost + cost[pos][0]); return; }
  for (int nxt = 0; nxt < N; nxt++) {
    if (!vis[nxt] && curCost + cost[pos][nxt] < best[0]) {
      vis[nxt] = true;
      tspBnB(nxt, cnt + 1, curCost + cost[pos][nxt], cost, vis, best);
      vis[nxt] = false;
    }
  }
}`,
    python: `def tsp_bnb(path, cur_cost):
  if len(path) == N: update_best(cur_cost + cost[path[-1]][0]); return
  for nxt in unvisited:
    if lower_bound(path, nxt) < best_cost: tsp_bnb(path + [nxt], cur_cost + cost[path[-1]][nxt])`,
    rust: `fn tsp_bnb(pos: usize, cnt: usize, cur: i32, cost: &[Vec<i32>], vis: &mut [bool], best: &mut i32) {
  let n = cost.len();
  if cnt == n { *best = (*best).min(cur + cost[pos][0]); return; }
  for nxt in 0..n {
    if !vis[nxt] && cur + cost[pos][nxt] < *best {
      vis[nxt] = true;
      tsp_bnb(nxt, cnt + 1, cur + cost[pos][nxt], cost, vis, best);
      vis[nxt] = false;
    }
  }
}`,
    ts: `function tspBnB(pos: number, cnt: number, curCost: number, cost: number[][], vis: boolean[], best: { val: number }) {
  const N = cost.length;
  if (cnt === N) { best.val = Math.min(best.val, curCost + cost[pos][0]); return; }
  for (let nxt = 0; nxt < N; nxt++) {
    if (!vis[nxt] && curCost + cost[pos][nxt] < best.val) {
      vis[nxt] = true;
      tspBnB(nxt, cnt + 1, curCost + cost[pos][nxt], cost, vis, best);
      vis[nxt] = false;
    }
  }
}`,
    go: `func tspBnB(pos, cnt, cur int, cost [][]int, vis []bool, best *int) {
  n := len(cost)
  if cnt == n { if cur+cost[pos][0] < *best { *best = cur + cost[pos][0] }; return }
  for nxt := 0; nxt < n; nxt++ {
    if !vis[nxt] && cur+cost[pos][nxt] < *best {
      vis[nxt] = true
      tspBnB(nxt, cnt+1, cur+cost[pos][nxt], cost, vis, best)
      vis[nxt] = false
    }
  }
}`,
    tags: { init: [1], 'update-best': [2], prune: [5], branch: [6], done: [2] },
  }),

  'knapsack-bnb': buildCodeMap({
    pseudocode: `procedure knapsackBnB(node):
  if node.weight <= W and node.profit > maxProfit then maxProfit ← node.profit
  if node.bound <= maxProfit then PRUNE
  branch left (include next item)
  branch right (exclude next item)`,
    c: `void knapsackBnB(int idx, int w, int v, int W, Item items[], int n, int *maxP) {
  if (w <= W && v > *maxP) *maxP = v;
  if (idx == n || upperBound(idx, w, v, W, items, n) <= *maxP) return;
  if (w + items[idx].w <= W) knapsackBnB(idx + 1, w + items[idx].w, v + items[idx].v, W, items, n, maxP);
  knapsackBnB(idx + 1, w, v, W, items, n, maxP);
}`,
    cpp: `void knapsackBnB(int idx, int w, int v, int W, vector<Item>& it, int& best) {
  if (w <= W && v > best) best = v;
  if (idx == (int)it.size() || upperBound(idx, w, v, W, it) <= best) return;
  if (w + it[idx].w <= W) knapsackBnB(idx + 1, w + it[idx].w, v + it[idx].v, W, it, best);
  knapsackBnB(idx + 1, w, v, W, it, best);
}`,
    java: `void knapsackBnB(int idx, int w, int v, int W, Item[] it, int[] best) {
  if (w <= W && v > best[0]) best[0] = v;
  if (idx == it.length || upperBound(idx, w, v, W, it) <= best[0]) return;
  if (w + it[idx].w <= W) knapsackBnB(idx + 1, w + it[idx].w, v + it[idx].v, W, it, best);
  knapsackBnB(idx + 1, w, v, W, it, best);
}`,
    python: `def knapsack_bnb(idx, w, v):
  if w <= W and v > max_profit: update_best(v)
  if upper_bound(idx, w, v) <= max_profit: return  # prune
  knapsack_bnb(idx + 1, w + items[idx].w, v + items[idx].v)
  knapsack_bnb(idx + 1, w, v)`,
    rust: `fn knapsack_bnb(idx: usize, w: i32, v: i32, cap: i32, items: &[(i32, i32)], best: &mut i32) {
  if w <= cap && v > *best { *best = v; }
  if idx == items.len() || upper_bound(idx, w, v, cap, items) <= *best as f64 { return; }
  if w + items[idx].0 <= cap { knapsack_bnb(idx + 1, w + items[idx].0, v + items[idx].1, cap, items, best); }
  knapsack_bnb(idx + 1, w, v, cap, items, best);
}`,
    ts: `function knapsackBnB(idx: number, w: number, v: number, W: number, items: { w: number; v: number }[], best: { val: number }) {
  if (w <= W && v > best.val) best.val = v;
  if (idx === items.length || upperBound(idx, w, v, W, items) <= best.val) return;
  if (w + items[idx].w <= W) knapsackBnB(idx + 1, w + items[idx].w, v + items[idx].v, W, items, best);
  knapsackBnB(idx + 1, w, v, W, items, best);
}`,
    go: `func knapsackBnB(idx, w, v, W int, items [][2]int, best *int) {
  if w <= W && v > *best { *best = v }
  if idx == len(items) || upperBound(idx, w, v, W, items) <= float64(*best) { return }
  if w+items[idx][0] <= W { knapsackBnB(idx+1, w+items[idx][0], v+items[idx][1], W, items, best) }
  knapsackBnB(idx+1, w, v, W, items, best)
}`,
    tags: { init: [1], best: [2], prune: [3], branch: [4, 5] },
  }),

  'complexity-reference': buildCodeMap({
    pseudocode: `procedure masterTheorem(a, b, k):
  crit ← log(a) / log(b)
  if k < crit then return "Case 1: Theta(n^" + crit + ")"
  if k == crit then return "Case 2: Theta(n^" + k + " log n)"
  return "Case 3: Theta(n^" + k + ")"`,
    c: `int masterCase(int a, int b, double k) {
  double crit = log((double)a) / log((double)b);
  if (k < crit - 1e-6) return 1;
  if (fabs(k - crit) <= 1e-6) return 2;
  return 3;
}`,
    cpp: `string masterTheorem(int a, int b, double k) {
  double crit = log(a) / log(b);
  if (k < crit - 1e-6) return "Case 1: Theta(n^" + to_string(crit) + ")";
  if (abs(k - crit) <= 1e-6) return "Case 2: Theta(n^k log n)";
  return "Case 3: Theta(n^k)";
}`,
    java: `String masterTheorem(int a, int b, double k) {
  double crit = Math.log(a) / Math.log(b);
  if (k < crit - 1e-6) return "Case 1: Theta(n^" + crit + ")";
  if (Math.abs(k - crit) <= 1e-6) return "Case 2: Theta(n^k log n)";
  return "Case 3: Theta(n^k)";
}`,
    python: `import math
def master_theorem(a: int, b: int, k: float) -> str:
  crit = math.log(a, b)
  if k < crit - 1e-6: return f"Case 1: Theta(n^{crit:.2f})"
  if abs(k - crit) <= 1e-6: return f"Case 2: Theta(n^{k} log n)"
  return f"Case 3: Theta(n^{k})"`,
    rust: `fn master_theorem(a: f64, b: f64, k: f64) -> &'static str {
  let crit = a.log(b);
  if k < crit - 1e-6 { "Case 1: Theta(n^(log_b a))" }
  else if (k - crit).abs() <= 1e-6 { "Case 2: Theta(n^k log n)" }
  else { "Case 3: Theta(n^k)" }
}`,
    ts: `function masterTheorem(a: number, b: number, k: number): string {
  const crit = Math.log(a) / Math.log(b);
  if (k < crit - 1e-6) return \`Case 1: Theta(n^\${crit.toFixed(2)})\`;
  if (Math.abs(k - crit) <= 1e-6) return \`Case 2: Theta(n^\${k} log n)\`;
  return \`Case 3: Theta(n^\${k})\`;
}`,
    go: `func masterTheorem(a, b, k float64) string {
  crit := math.Log(a) / math.Log(b)
  if k < crit-1e-6 { return fmt.Sprintf("Case 1: Theta(n^%.2f)", crit) }
  if math.Abs(k-crit) <= 1e-6 { return fmt.Sprintf("Case 2: Theta(n^%.1f log n)", k) }
  return fmt.Sprintf("Case 3: Theta(n^%.1f)", k)
}`,
    tags: { ref: [1, 2, 3, 4, 5] },
  }),
};
