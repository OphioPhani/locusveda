import { AlgorithmCodeMap } from '../../types/algorithm';
import { buildCodeMap } from './builder';

export const SEARCHING_CODES: Record<string, AlgorithmCodeMap> = {
  'linear-search': buildCodeMap({
    pseudocode: `procedure linearSearch(A, target):
  for i ← 0 to length(A) - 1 do
    if A[i] == target then
      return i
  return -1`,
    c: `int linearSearch(int a[], int n, int target) {
  for (int i = 0; i < n; i++)
    if (a[i] == target) return i;
  return -1;
}`,
    cpp: `int linearSearch(const vector<int>& a, int target) {
  for (int i = 0; i < (int)a.size(); ++i)
    if (a[i] == target) return i;
  return -1;
}`,
    java: `static int linearSearch(int[] a, int target) {
  for (int i = 0; i < a.length; i++)
    if (a[i] == target) return i;
  return -1;
}`,
    python: `def linear_search(a: list[int], target: int) -> int:
  for i, val in enumerate(a):
    if val == target:
      return i
  return -1`,
    rust: `fn linear_search(a: &[i32], target: i32) -> Option<usize> {
  for (i, &val) in a.iter().enumerate() {
    if val == target { return Some(i); }
  }
  None
}`,
    ts: `function linearSearch(a: number[], target: number): number {
  for (let i = 0; i < a.length; i++) {
    if (a[i] === target) return i;
  }
  return -1;
}`,
    go: `func linearSearch(a []int, target int) int {
  for i, v := range a {
    if v == target { return i }
  }
  return -1
}`,
    tags: { init: [1], check: [2, 3], found: [3, 4], 'not-found': [5] },
  }),

  'binary-search': buildCodeMap({
    pseudocode: `procedure binarySearch(A, target):
  lo ← 0; hi ← length(A) - 1
  while lo <= hi do
    mid ← floor((lo + hi) / 2)
    if A[mid] == target then return mid
    else if A[mid] < target then lo ← mid + 1
    else hi ← mid - 1
  return -1`,
    c: `int binarySearch(int a[], int n, int target) {
  int lo = 0, hi = n - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == target) return mid;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    cpp: `int binarySearch(const vector<int>& a, int target) {
  int lo = 0, hi = (int)a.size() - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == target) return mid;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    java: `static int binarySearch(int[] a, int target) {
  int lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == target) return mid;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    python: `def binary_search(a: list[int], target: int) -> int:
  lo, hi = 0, len(a) - 1
  while lo <= hi:
    mid = (lo + hi) // 2
    if a[mid] == target: return mid
    if a[mid] < target: lo = mid + 1
    else: hi = mid - 1
  return -1`,
    rust: `fn binary_search(a: &[i32], target: i32) -> Option<usize> {
  let (mut lo, mut hi) = (0usize, a.len());
  while lo < hi {
    let mid = lo + (hi - lo) / 2;
    if a[mid] == target { return Some(mid); }
    if a[mid] < target { lo = mid + 1; } else { hi = mid; }
  }
  None
}`,
    ts: `function binarySearch(a: number[], target: number): number {
  let lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (a[mid] === target) return mid;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    go: `func binarySearch(a []int, target int) int {
  lo, hi := 0, len(a)-1
  for lo <= hi {
    mid := lo + (hi-lo)/2
    if a[mid] == target { return mid }
    if a[mid] < target { lo = mid + 1 } else { hi = mid - 1 }
  }
  return -1
}`,
    tags: { init: [1, 2], mid: [4], found: [5], 'go-right': [6], 'go-left': [7], 'not-found': [8] },
  }),

  'jump-search': buildCodeMap({
    pseudocode: `procedure jumpSearch(A, target):
  step ← floor(sqrt(n)); prev ← 0
  while A[min(step, n) - 1] < target do
    prev ← step; step ← step + floor(sqrt(n))
    if prev >= n then return -1
  for i ← prev to min(step, n) - 1 do
    if A[i] == target then return i
  return -1`,
    c: `int jumpSearch(int a[], int n, int target) {
  int step = sqrt(n), prev = 0;
  while (a[(step < n ? step : n) - 1] < target) {
    prev = step; step += sqrt(n);
    if (prev >= n) return -1;
  }
  for (int i = prev; i < (step < n ? step : n); i++)
    if (a[i] == target) return i;
  return -1;
}`,
    cpp: `int jumpSearch(const vector<int>& a, int target) {
  int n = a.size(), step = sqrt(n), prev = 0;
  while (a[min(step, n) - 1] < target) {
    prev = step; step += sqrt(n);
    if (prev >= n) return -1;
  }
  for (int i = prev; i < min(step, n); ++i)
    if (a[i] == target) return i;
  return -1;
}`,
    java: `static int jumpSearch(int[] a, int target) {
  int n = a.length, step = (int)Math.sqrt(n), prev = 0;
  while (a[Math.min(step, n) - 1] < target) {
    prev = step; step += (int)Math.sqrt(n);
    if (prev >= n) return -1;
  }
  for (int i = prev; i < Math.min(step, n); i++)
    if (a[i] == target) return i;
  return -1;
}`,
    python: `def jump_search(a: list[int], target: int) -> int:
  n = len(a); step = int(n ** 0.5); prev = 0
  while a[min(step, n) - 1] < target:
    prev = step; step += int(n ** 0.5)
    if prev >= n: return -1
  for i in range(prev, min(step, n)):
    if a[i] == target: return i
  return -1`,
    rust: `fn jump_search(a: &[i32], target: i32) -> Option<usize> {
  let n = a.len(); let jmp = (n as f64).sqrt() as usize;
  let (mut prev, mut step) = (0, jmp.max(1));
  while a[step.min(n) - 1] < target {
    prev = step; step += jmp.max(1);
    if prev >= n { return None; }
  }
  (prev..step.min(n)).find(|&i| a[i] == target)
}`,
    ts: `function jumpSearch(a: number[], target: number): number {
  const n = a.length; let step = Math.floor(Math.sqrt(n)), prev = 0;
  while (a[Math.min(step, n) - 1] < target) {
    prev = step; step += Math.floor(Math.sqrt(n));
    if (prev >= n) return -1;
  }
  for (let i = prev; i < Math.min(step, n); i++)
    if (a[i] === target) return i;
  return -1;
}`,
    go: `func jumpSearch(a []int, target int) int {
  n := len(a); step := int(math.Sqrt(float64(n))); prev := 0
  for a[min(step, n)-1] < target {
    prev = step; step += int(math.Sqrt(float64(n)))
    if prev >= n { return -1 }
  }
  for i := prev; i < min(step, n); i++ { if a[i] == target { return i } }
  return -1
}`,
    tags: { init: [1, 2], jump: [3, 4], 'linear-phase': [6, 7], found: [7], 'not-found': [8] },
  }),

  'interpolation-search': buildCodeMap({
    pseudocode: `procedure interpolationSearch(A, target):
  lo ← 0; hi ← length(A) - 1
  while lo <= hi and target >= A[lo] and target <= A[hi] do
    pos ← lo + floor((target - A[lo]) * (hi - lo) / (A[hi] - A[lo]))
    if A[pos] == target then return pos
    if A[pos] < target then lo ← pos + 1 else hi ← pos - 1
  return -1`,
    c: `int interpolationSearch(int a[], int n, int target) {
  int lo = 0, hi = n - 1;
  while (lo <= hi && target >= a[lo] && target <= a[hi]) {
    int pos = lo + ((double)(hi - lo) / (a[hi] - a[lo])) * (target - a[lo]);
    if (a[pos] == target) return pos;
    if (a[pos] < target) lo = pos + 1; else hi = pos - 1;
  }
  return -1;
}`,
    cpp: `int interpolationSearch(const vector<int>& a, int target) {
  int lo = 0, hi = (int)a.size() - 1;
  while (lo <= hi && target >= a[lo] && target <= a[hi]) {
    int pos = lo + ((target - a[lo]) * (hi - lo)) / max(1, a[hi] - a[lo]);
    if (a[pos] == target) return pos;
    if (a[pos] < target) lo = pos + 1; else hi = pos - 1;
  }
  return -1;
}`,
    java: `static int interpolationSearch(int[] a, int target) {
  int lo = 0, hi = a.length - 1;
  while (lo <= hi && target >= a[lo] && target <= a[hi]) {
    int pos = lo + ((target - a[lo]) * (hi - lo)) / Math.max(1, a[hi] - a[lo]);
    if (a[pos] == target) return pos;
    if (a[pos] < target) lo = pos + 1; else hi = pos - 1;
  }
  return -1;
}`,
    python: `def interpolation_search(a: list[int], target: int) -> int:
  lo, hi = 0, len(a) - 1
  while lo <= hi and a[lo] <= target <= a[hi]:
    pos = lo + ((target - a[lo]) * (hi - lo)) // max(1, a[hi] - a[lo])
    if a[pos] == target: return pos
    if a[pos] < target: lo = pos + 1
    else: hi = pos - 1
  return -1`,
    rust: `fn interpolation_search(a: &[i32], target: i32) -> Option<usize> {
  let (mut lo, mut hi) = (0usize, a.len() - 1);
  while lo <= hi && target >= a[lo] && target <= a[hi] {
    let pos = lo + ((target - a[lo]) as usize * (hi - lo)) / (a[hi] - a[lo]).max(1) as usize;
    if a[pos] == target { return Some(pos); }
    if a[pos] < target { lo = pos + 1; } else { hi = pos.saturating_sub(1); }
  }
  None
}`,
    ts: `function interpolationSearch(a: number[], target: number): number {
  let lo = 0, hi = a.length - 1;
  while (lo <= hi && target >= a[lo] && target <= a[hi]) {
    const pos = lo + Math.floor(((target - a[lo]) * (hi - lo)) / Math.max(1, a[hi] - a[lo]));
    if (a[pos] === target) return pos;
    if (a[pos] < target) lo = pos + 1; else hi = pos - 1;
  }
  return -1;
}`,
    go: `func interpolationSearch(a []int, target int) int {
  lo, hi := 0, len(a)-1
  for lo <= hi && target >= a[lo] && target <= a[hi] {
    pos := lo + ((target-a[lo])*(hi-lo))/max(1, a[hi]-a[lo])
    if a[pos] == target { return pos }
    if a[pos] < target { lo = pos + 1 } else { hi = pos - 1 }
  }
  return -1
}`,
    tags: { init: [1, 2], probe: [4], found: [5], 'not-found': [7] },
  }),

  'exponential-search': buildCodeMap({
    pseudocode: `procedure exponentialSearch(A, target):
  if A[0] == target then return 0
  bound ← 1
  while bound < n and A[bound] <= target do
    bound ← bound * 2
  return binarySearch(A, bound / 2, min(bound, n - 1), target)`,
    c: `int exponentialSearch(int a[], int n, int target) {
  if (a[0] == target) return 0;
  int i = 1;
  while (i < n && a[i] <= target) i *= 2;
  return binarySearchRange(a, i / 2, min(i, n - 1), target);
}`,
    cpp: `int exponentialSearch(const vector<int>& a, int target) {
  if (a[0] == target) return 0;
  int i = 1, n = a.size();
  while (i < n && a[i] <= target) i *= 2;
  return binarySearch(a, i / 2, min(i, n - 1), target);
}`,
    java: `static int exponentialSearch(int[] a, int target) {
  if (a[0] == target) return 0;
  int i = 1;
  while (i < a.length && a[i] <= target) i *= 2;
  return Arrays.binarySearch(a, i / 2, Math.min(i, a.length), target);
}`,
    python: `def exponential_search(a: list[int], target: int) -> int:
  if a[0] == target: return 0
  bound = 1
  while bound < len(a) and a[bound] <= target:
    bound *= 2
  return binary_search(a, bound // 2, min(bound, len(a) - 1), target)`,
    rust: `fn exponential_search(a: &[i32], target: i32) -> Option<usize> {
  if a[0] == target { return Some(0); }
  let mut bound = 1;
  while bound < a.len() && a[bound] <= target { bound *= 2; }
  a[bound / 2..bound.min(a.len())].binary_search(&target).ok().map(|i| i + bound / 2)
}`,
    ts: `function exponentialSearch(a: number[], target: number): number {
  if (a[0] === target) return 0;
  let bound = 1;
  while (bound < a.length && a[bound] <= target) bound *= 2;
  return binarySearchRange(a, Math.floor(bound / 2), Math.min(bound, a.length - 1), target);
}`,
    go: `func exponentialSearch(a []int, target int) int {
  if a[0] == target { return 0 }
  bound := 1
  for bound < len(a) && a[bound] <= target { bound *= 2 }
  return binarySearchRange(a, bound/2, min(bound, len(a)-1), target)
}`,
    tags: { init: [1, 2], double: [4, 5], binary: [6], found: [2, 6], 'not-found': [6] },
  }),

  'ternary-search': buildCodeMap({
    pseudocode: `procedure ternarySearch(A, target):
  lo ← 0; hi ← length(A) - 1
  while lo <= hi do
    mid1 ← lo + floor((hi - lo) / 3)
    mid2 ← hi - floor((hi - lo) / 3)
    if A[mid1] == target then return mid1
    if A[mid2] == target then return mid2
    if target < A[mid1] then hi ← mid1 - 1
    else if target > A[mid2] then lo ← mid2 + 1
    else lo ← mid1 + 1; hi ← mid2 - 1`,
    c: `int ternarySearch(int a[], int lo, int hi, int target) {
  while (lo <= hi) {
    int m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
    if (a[m1] == target) return m1;
    if (a[m2] == target) return m2;
    if (target < a[m1]) hi = m1 - 1;
    else if (target > a[m2]) lo = m2 + 1;
    else { lo = m1 + 1; hi = m2 - 1; }
  }
  return -1;
}`,
    cpp: `int ternarySearch(const vector<int>& a, int target) {
  int lo = 0, hi = (int)a.size() - 1;
  while (lo <= hi) {
    int m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
    if (a[m1] == target) return m1;
    if (a[m2] == target) return m2;
    if (target < a[m1]) hi = m1 - 1;
    else if (target > a[m2]) lo = m2 + 1;
    else { lo = m1 + 1; hi = m2 - 1; }
  }
  return -1;
}`,
    java: `static int ternarySearch(int[] a, int target) {
  int lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    int m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
    if (a[m1] == target) return m1;
    if (a[m2] == target) return m2;
    if (target < a[m1]) hi = m1 - 1;
    else if (target > a[m2]) lo = m2 + 1;
    else { lo = m1 + 1; hi = m2 - 1; }
  }
  return -1;
}`,
    python: `def ternary_search(a: list[int], target: int) -> int:
  lo, hi = 0, len(a) - 1
  while lo <= hi:
    m1 = lo + (hi - lo) // 3
    m2 = hi - (hi - lo) // 3
    if a[m1] == target: return m1
    if a[m2] == target: return m2
    if target < a[m1]: hi = m1 - 1
    elif target > a[m2]: lo = m2 + 1
    else: lo, hi = m1 + 1, m2 - 1
  return -1`,
    rust: `fn ternary_search(a: &[i32], target: i32) -> Option<usize> {
  let (mut lo, mut hi) = (0usize, a.len() - 1);
  while lo <= hi {
    let d = (hi - lo) / 3;
    let (m1, m2) = (lo + d, hi - d);
    if a[m1] == target { return Some(m1); }
    if a[m2] == target { return Some(m2); }
    if target < a[m1] { hi = m1 - 1; } else if target > a[m2] { lo = m2 + 1; }
    else { lo = m1 + 1; hi = m2 - 1; }
  }
  None
}`,
    ts: `function ternarySearch(a: number[], target: number): number {
  let lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    const m1 = lo + Math.floor((hi - lo) / 3), m2 = hi - Math.floor((hi - lo) / 3);
    if (a[m1] === target) return m1;
    if (a[m2] === target) return m2;
    if (target < a[m1]) hi = m1 - 1;
    else if (target > a[m2]) lo = m2 + 1;
    else { lo = m1 + 1; hi = m2 - 1; }
  }
  return -1;
}`,
    go: `func ternarySearch(a []int, target int) int {
  lo, hi := 0, len(a)-1
  for lo <= hi {
    m1, m2 := lo+(hi-lo)/3, hi-(hi-lo)/3
    if a[m1] == target { return m1 }
    if a[m2] == target { return m2 }
    if target < a[m1] { hi = m1 - 1 } else if target > a[m2] { lo = m2 + 1 } else { lo, hi = m1+1, m2-1 }
  }
  return -1
}`,
    tags: { init: [1, 2], mids: [4, 5], found: [6, 7], 'not-found': [10] },
  }),
};

const HASH_SPEC = {
  pseudocode: `procedure hashInsert(table, key, m):
  idx ← h(key) mod m
  for i ← 0 to m - 1 do
    slot ← probe(idx, i) mod m
    if table[slot] is empty then
      table[slot] ← key; return slot
  return FULL`,
  c: `int hashInsert(int table[], int m, int key) {
  int h1 = key % m;
  for (int i = 0; i < m; i++) {
    int slot = probe(h1, i, m);
    if (table[slot] == EMPTY) { table[slot] = key; return slot; }
  }
  return -1;
}`,
  cpp: `int hashInsert(vector<int>& table, int key) {
  int m = table.size(), h1 = key % m;
  for (int i = 0; i < m; ++i) {
    int slot = probe(h1, i, m);
    if (table[slot] == -1) { table[slot] = key; return slot; }
  }
  return -1;
}`,
  java: `int insert(int[] table, int key) {
  int m = table.length, h1 = key % m;
  for (int i = 0; i < m; i++) {
    int slot = probe(h1, i, m);
    if (table[slot] == -1) { table[slot] = key; return slot; }
  }
  return -1;
}`,
  python: `def hash_insert(table: list[int | None], key: int) -> int:
  m = len(table)
  for i in range(m):
    slot = probe(key % m, i, m)
    if table[slot] is None:
      table[slot] = key; return slot
  return -1`,
  rust: `fn hash_insert(table: &mut [Option<i32>], key: i32) -> Option<usize> {
  let m = table.len();
  for i in 0..m {
    let slot = probe((key as usize) % m, i, m);
    if table[slot].is_none() { table[slot] = Some(key); return Some(slot); }
  }
  None
}`,
  ts: `function hashInsert(table: (number | null)[], key: number): number {
  const m = table.length;
  for (let i = 0; i < m; i++) {
    const slot = probe(key % m, i, m);
    if (table[slot] === null) { table[slot] = key; return slot; }
  }
  return -1;
}`,
  go: `func hashInsert(table []int, key int) int {
  m := len(table)
  for i := 0; i < m; i++ {
    slot := probe(key%m, i, m)
    if table[slot] == -1 { table[slot] = key; return slot }
  }
  return -1
}`,
  tags: { init: [1, 2], insert: [5, 6], collision: [3, 4], full: [7], done: [6] },
};

SEARCHING_CODES['hash-chaining'] = buildCodeMap({
  ...HASH_SPEC,
  pseudocode: `procedure chainInsert(buckets, key, m):
  slot ← key mod m
  append key to buckets[slot]`,
});
SEARCHING_CODES['hash-linear'] = buildCodeMap(HASH_SPEC);
SEARCHING_CODES['hash-quadratic'] = buildCodeMap(HASH_SPEC);
SEARCHING_CODES['hash-double'] = buildCodeMap(HASH_SPEC);

SEARCHING_CODES['naive-string'] = buildCodeMap({
  pseudocode: `procedure naiveSearch(text, pat):
  for i ← 0 to n - m do
    j ← 0
    while j < m and text[i + j] == pat[j] do j ← j + 1
    if j == m then recordMatch(i)`,
  c: `void naiveSearch(char* txt, char* pat) {
  int n = strlen(txt), m = strlen(pat);
  for (int i = 0; i <= n - m; i++) {
    int j = 0;
    while (j < m && txt[i + j] == pat[j]) j++;
    if (j == m) printf("Match at %d\\n", i);
  }
}`,
  cpp: `vector<int> naiveSearch(string txt, string pat) {
  vector<int> res;
  for (int i = 0; i + pat.size() <= txt.size(); ++i) {
    int j = 0;
    while (j < (int)pat.size() && txt[i+j] == pat[j]) ++j;
    if (j == (int)pat.size()) res.push_back(i);
  }
  return res;
}`,
  java: `List<Integer> naiveSearch(String txt, String pat) {
  List<Integer> res = new ArrayList<>();
  for (int i = 0; i <= txt.length() - pat.length(); i++) {
    int j = 0;
    while (j < pat.length() && txt.charAt(i + j) == pat.charAt(j)) j++;
    if (j == pat.length()) res.add(i);
  }
  return res;
}`,
  python: `def naive_search(txt: str, pat: str) -> list[int]:
  n, m = len(txt), len(pat)
  return [i for i in range(n - m + 1) if txt[i:i+m] == pat]`,
  rust: `fn naive_search(txt: &str, pat: &str) -> Vec<usize> {
  txt.match_indices(pat).map(|(i, _)| i).collect()
}`,
  ts: `function naiveSearch(txt: string, pat: string): number[] {
  const res: number[] = [];
  for (let i = 0; i <= txt.length - pat.length; i++) {
    let j = 0;
    while (j < pat.length && txt[i + j] === pat[j]) j++;
    if (j === pat.length) res.push(i);
  }
  return res;
}`,
  go: `func naiveSearch(txt, pat string) []int {
  var res []int
  for i := 0; i <= len(txt)-len(pat); i++ {
    if txt[i:i+len(pat)] == pat { res = append(res, i) }
  }
  return res
}`,
  tags: { init: [1], compare: [4], match: [5], done: [5] },
});

SEARCHING_CODES['kmp'] = buildCodeMap({
  pseudocode: `procedure KMP(text, pat):
  lps ← computeLPS(pat)
  i ← 0; j ← 0
  while i < length(text) do
    if text[i] == pat[j] then i++; j++
    if j == m then recordMatch(i - j); j ← lps[j - 1]
    else if text[i] != pat[j] then
      if j != 0 then j ← lps[j - 1] else i++`,
  c: `void kmpSearch(char* txt, char* pat, int* lps) {
  int i = 0, j = 0, n = strlen(txt), m = strlen(pat);
  while (i < n) {
    if (txt[i] == pat[j]) { i++; j++; }
    if (j == m) { printf("%d ", i - j); j = lps[j - 1]; }
    else if (i < n && txt[i] != pat[j]) j ? (j = lps[j - 1]) : i++;
  }
}`,
  cpp: `vector<int> kmpSearch(string txt, string pat) {
  vector<int> lps = buildLPS(pat), res;
  for (int i = 0, j = 0; i < (int)txt.size();) {
    if (txt[i] == pat[j]) { ++i; ++j; }
    if (j == (int)pat.size()) { res.push_back(i - j); j = lps[j - 1]; }
    else if (i < (int)txt.size() && txt[i] != pat[j]) j ? j = lps[j - 1] : ++i;
  }
  return res;
}`,
  java: `List<Integer> kmpSearch(String txt, String pat) {
  int[] lps = buildLPS(pat); List<Integer> res = new ArrayList<>();
  int i = 0, j = 0;
  while (i < txt.length()) {
    if (txt.charAt(i) == pat.charAt(j)) { i++; j++; }
    if (j == pat.length()) { res.add(i - j); j = lps[j - 1]; }
    else if (i < txt.length() && txt.charAt(i) != pat.charAt(j))
      if (j != 0) j = lps[j - 1]; else i++;
  }
  return res;
}`,
  python: `def kmp_search(txt: str, pat: str) -> list[int]:
  lps = build_lps(pat); res = []; i = j = 0
  while i < len(txt):
    if txt[i] == pat[j]: i += 1; j += 1
    if j == len(pat): res.append(i - j); j = lps[j - 1]
    elif i < len(txt) and txt[i] != pat[j]:
      j = lps[j - 1] if j else 0
      if j == 0 and txt[i] != pat[0]: i += 1
  return res`,
  rust: `fn kmp_search(txt: &[u8], pat: &[u8], lps: &[usize]) -> Vec<usize> {
  let (mut i, mut j, mut res) = (0, 0, vec![]);
  while i < txt.len() {
    if txt[i] == pat[j] { i += 1; j += 1; }
    if j == pat.len() { res.push(i - j); j = lps[j - 1]; }
    else if i < txt.len() && txt[i] != pat[j] { if j > 0 { j = lps[j - 1]; } else { i += 1; } }
  }
  res
}`,
  ts: `function kmpSearch(txt: string, pat: string): number[] {
  const lps = buildLPS(pat), res: number[] = [];
  let i = 0, j = 0;
  while (i < txt.length) {
    if (txt[i] === pat[j]) { i++; j++; }
    if (j === pat.length) { res.push(i - j); j = lps[j - 1]; }
    else if (i < txt.length && txt[i] !== pat[j]) {
      if (j !== 0) j = lps[j - 1]; else i++;
    }
  }
  return res;
}`,
  go: `func kmpSearch(txt, pat string, lps []int) []int {
  i, j, res := 0, 0, []int{}
  for i < len(txt) {
    if txt[i] == pat[j] { i++; j++ }
    if j == len(pat) { res = append(res, i-j); j = lps[j-1] } else if i < len(txt) && txt[i] != pat[j] {
      if j != 0 { j = lps[j-1] } else { i++ }
    }
  }
  return res
}`,
  tags: { lps: [2], search: [5, 7, 8], match: [6], done: [6] },
});

SEARCHING_CODES['rabin-karp'] = buildCodeMap({
  pseudocode: `procedure rabinKarp(text, pat, q):
  pHash ← hash(pat); tHash ← hash(text[0..m-1])
  for i ← 0 to n - m do
    if pHash == tHash and text[i..i+m-1] == pat then recordMatch(i)
    if i < n - m then tHash ← rollHash(tHash, text[i], text[i+m])`,
  c: `void rabinKarp(char* txt, char* pat, int q) {
  int p = 0, t = 0, h = 1; // precompute h = d^(m-1) % q
  for (int i = 0; i <= n - m; i++) {
    if (p == t && strncmp(txt + i, pat, m) == 0) printf("%d ", i);
    if (i < n - m) t = (d*(t - txt[i]*h) + txt[i+m]) % q;
  }
}`,
  cpp: `vector<int> rabinKarp(string txt, string pat, int q = 101) {
  vector<int> res; int p = 0, t = 0, h = 1;
  for (int i = 0; i <= (int)txt.size() - (int)pat.size(); ++i) {
    if (p == t && txt.substr(i, pat.size()) == pat) res.push_back(i);
    if (i < (int)txt.size() - (int)pat.size()) t = roll(t, txt[i], txt[i + pat.size()], h, q);
  }
  return res;
}`,
  java: `List<Integer> rabinKarp(String txt, String pat, int q) {
  List<Integer> res = new ArrayList<>(); int p = 0, t = 0, h = 1;
  for (int i = 0; i <= txt.length() - pat.length(); i++) {
    if (p == t && txt.startsWith(pat, i)) res.add(i);
    if (i < txt.length() - pat.length()) t = roll(t, txt.charAt(i), txt.charAt(i + pat.length()), h, q);
  }
  return res;
}`,
  python: `def rabin_karp(txt: str, pat: str, q: int = 101) -> list[int]:
  n, m = len(txt), len(pat); p = t = 0; h = pow(256, m - 1, q)
  res = []
  for i in range(n - m + 1):
    if p == t and txt[i:i+m] == pat: res.append(i)
    if i < n - m: t = (256 * (t - ord(txt[i]) * h) + ord(txt[i + m])) % q
  return res`,
  rust: `fn rabin_karp(txt: &[u8], pat: &[u8], q: i64) -> Vec<usize> {
  let (n, m) = (txt.len(), pat.len()); let (mut p, mut t, h) = (0i64, 0i64, 1i64);
  let mut res = vec![];
  for i in 0..=n.saturating_sub(m) {
    if p == t && &txt[i..i+m] == pat { res.push(i); }
    if i + m < n { t = (256 * (t - txt[i] as i64 * h) + txt[i + m] as i64).rem_euclid(q); }
  }
  res
}`,
  ts: `function rabinKarp(txt: string, pat: string, q = 101): number[] {
  const res: number[] = []; let p = 0, t = 0, h = 1;
  for (let i = 0; i <= txt.length - pat.length; i++) {
    if (p === t && txt.slice(i, i + pat.length) === pat) res.push(i);
    if (i < txt.length - pat.length) t = rollHash(t, txt[i], txt[i + pat.length], h, q);
  }
  return res;
}`,
  go: `func rabinKarp(txt, pat string, q int) []int {
  var res []int; p, t, h := 0, 0, 1
  for i := 0; i <= len(txt)-len(pat); i++ {
    if p == t && txt[i:i+len(pat)] == pat { res = append(res, i) }
    if i < len(txt)-len(pat) { t = roll(t, txt[i], txt[i+len(pat)], h, q) }
  }
  return res
}`,
  tags: { init: [1, 2], 'hash-check': [4], match: [4], done: [5] },
});

SEARCHING_CODES['boyer-moore'] = buildCodeMap({
  pseudocode: `procedure boyerMoore(text, pat):
  badChar ← buildLastOccurrence(pat)
  s ← 0
  while s <= n - m do
    j ← m - 1
    while j >= 0 and pat[j] == text[s + j] do j--
    if j < 0 then recordMatch(s); s ← s + goodShift
    else s ← s + max(1, j - badChar[text[s + j]])`,
  c: `void boyerMoore(char* txt, char* pat) {
  int badChar[256]; buildBadChar(pat, badChar);
  int s = 0, n = strlen(txt), m = strlen(pat);
  while (s <= n - m) {
    int j = m - 1;
    while (j >= 0 && pat[j] == txt[s + j]) j--;
    if (j < 0) { printf("%d ", s); s += (s + m < n) ? m - badChar[txt[s + m]] : 1; }
    else s += max(1, j - badChar[txt[s + j]]);
  }
}`,
  cpp: `vector<int> boyerMoore(string txt, string pat) {
  vector<int> bad(256, -1), res;
  for (int i = 0; i < (int)pat.size(); ++i) bad[pat[i]] = i;
  for (int s = 0; s <= (int)txt.size() - (int)pat.size();) {
    int j = (int)pat.size() - 1;
    while (j >= 0 && pat[j] == txt[s + j]) --j;
    if (j < 0) { res.push_back(s); s += 1; }
    else s += max(1, j - bad[txt[s + j]]);
  }
  return res;
}`,
  java: `List<Integer> boyerMoore(String txt, String pat) {
  int[] bad = new int[256]; Arrays.fill(bad, -1);
  for (int i = 0; i < pat.length(); i++) bad[pat.charAt(i)] = i;
  List<Integer> res = new ArrayList<>(); int s = 0;
  while (s <= txt.length() - pat.length()) {
    int j = pat.length() - 1;
    while (j >= 0 && pat.charAt(j) == txt.charAt(s + j)) j--;
    if (j < 0) { res.add(s); s++; }
    else s += Math.max(1, j - bad[txt.charAt(s + j)]);
  }
  return res;
}`,
  python: `def boyer_moore(txt: str, pat: str) -> list[int]:
  bad = {ch: i for i, ch in enumerate(pat)}
  res, s, n, m = [], 0, len(txt), len(pat)
  while s <= n - m:
    j = m - 1
    while j >= 0 and pat[j] == txt[s + j]: j -= 1
    if j < 0: res.append(s); s += 1
    else: s += max(1, j - bad.get(txt[s + j], -1))
  return res`,
  rust: `fn boyer_moore(txt: &[u8], pat: &[u8]) -> Vec<usize> {
  let mut bad = [-1isize; 256];
  for (i, &b) in pat.iter().enumerate() { bad[b as usize] = i as isize; }
  let (mut s, mut res, m) = (0usize, vec![], pat.len());
  while s + m <= txt.len() {
    let mut j = m as isize - 1;
    while j >= 0 && pat[j as usize] == txt[s + j as usize] { j -= 1; }
    if j < 0 { res.push(s); s += 1; }
    else { s += 1.max(j - bad[txt[s + j as usize] as usize]) as usize; }
  }
  res
}`,
  ts: `function boyerMoore(txt: string, pat: string): number[] {
  const bad = new Map<string, number>();
  for (let i = 0; i < pat.length; i++) bad.set(pat[i], i);
  const res: number[] = []; let s = 0;
  while (s <= txt.length - pat.length) {
    let j = pat.length - 1;
    while (j >= 0 && pat[j] === txt[s + j]) j--;
    if (j < 0) { res.push(s); s += 1; }
    else s += Math.max(1, j - (bad.get(txt[s + j]) ?? -1));
  }
  return res;
}`,
  go: `func boyerMoore(txt, pat string) []int {
  bad := make(map[byte]int)
  for i := 0; i < len(pat); i++ { bad[pat[i]] = i }
  var res []int; s := 0
  for s <= len(txt)-len(pat) {
    j := len(pat) - 1
    for j >= 0 && pat[j] == txt[s+j] { j-- }
    if j < 0 { res = append(res, s); s++ } else {
      occ := -1; if v, ok := bad[txt[s+j]]; ok { occ = v }
      s += max(1, j-occ)
    }
  }
  return res
}`,
  tags: { init: [1, 2], compare: [6], match: [7], shift: [8], done: [7] },
});
