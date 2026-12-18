import { AlgorithmCodeMap } from '../../types/algorithm';
import { buildCodeMap } from './builder';

export const SORTING_EXTRA_CODES: Record<string, AlgorithmCodeMap> = {
  'heap-sort': buildCodeMap({
    pseudocode: `procedure heapSort(A):
  buildMaxHeap(A)
  for end ← n - 1 downto 1 do
    swap(A[0], A[end])
    heapify(A, end, 0)
procedure heapify(A, size, i):
  largest ← maxChild(A, size, i)
  if largest != i then swap(A[i], A[largest]); heapify(A, size, largest)`,
    c: `void heapify(int a[], int n, int i) {
  int largest = i, l = 2 * i + 1, r = 2 * i + 2;
  if (l < n && a[l] > a[largest]) largest = l;
  if (r < n && a[r] > a[largest]) largest = r;
  if (largest != i) { swap(&a[i], &a[largest]); heapify(a, n, largest); }
}
void heapSort(int a[], int n) {
  for (int i = n/2 - 1; i >= 0; i--) heapify(a, n, i);
  for (int end = n - 1; end > 0; end--) { swap(&a[0], &a[end]); heapify(a, end, 0); }
}`,
    cpp: `void heapSort(vector<int>& a) {
  int n = a.size();
  for (int i = n/2 - 1; i >= 0; --i) heapify(a, n, i);
  for (int end = n - 1; end > 0; --end) {
    swap(a[0], a[end]);
    heapify(a, end, 0);
  }
}`,
    java: `static void heapSort(int[] a) {
  int n = a.length;
  for (int i = n/2 - 1; i >= 0; i--) heapify(a, n, i);
  for (int end = n - 1; end > 0; end--) {
    int t = a[0]; a[0] = a[end]; a[end] = t;
    heapify(a, end, 0);
  }
}`,
    python: `def heap_sort(a: list[int]) -> None:
  n = len(a)
  for i in range(n // 2 - 1, -1, -1):
    heapify(a, n, i)
  for end in range(n - 1, 0, -1):
    a[0], a[end] = a[end], a[0]
    heapify(a, end, 0)`,
    rust: `fn heap_sort(a: &mut [i32]) {
  let n = a.len();
  for i in (0..n / 2).rev() { heapify(a, n, i); }
  for end in (1..n).rev() {
    a.swap(0, end);
    heapify(a, end, 0);
  }
}`,
    ts: `function heapSort(a: number[]): number[] {
  const n = a.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(a, n, i);
  for (let end = n - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]];
    heapify(a, end, 0);
  }
  return a;
}`,
    go: `func heapSort(a []int) {
  n := len(a)
  for i := n/2 - 1; i >= 0; i-- { heapify(a, n, i) }
  for end := n - 1; end > 0; end-- {
    a[0], a[end] = a[end], a[0]
    heapify(a, end, 0)
  }
}`,
    tags: { init: [1, 2], heapify: [3, 7], swap: [4, 8], extract: [4, 5], done: [7] },
  }),

  'shell-sort': buildCodeMap({
    pseudocode: `procedure shellSort(A):
  gap ← floor(n / 2)
  while gap > 0 do
    for i ← gap to n - 1 do
      temp ← A[i]; j ← i
      while j >= gap and A[j - gap] > temp do
        A[j] ← A[j - gap]; j ← j - gap
      A[j] ← temp
    gap ← floor(gap / 2)`,
    c: `void shellSort(int a[], int n) {
  for (int gap = n/2; gap > 0; gap /= 2)
    for (int i = gap; i < n; i++) {
      int t = a[i], j = i;
      while (j >= gap && a[j - gap] > t) { a[j] = a[j - gap]; j -= gap; }
      a[j] = t;
    }
}`,
    cpp: `void shellSort(vector<int>& a) {
  for (int gap = a.size()/2; gap > 0; gap /= 2)
    for (int i = gap; i < (int)a.size(); ++i) {
      int t = a[i], j = i;
      while (j >= gap && a[j - gap] > t) { a[j] = a[j - gap]; j -= gap; }
      a[j] = t;
    }
}`,
    java: `static void shellSort(int[] a) {
  for (int gap = a.length/2; gap > 0; gap /= 2)
    for (int i = gap; i < a.length; i++) {
      int t = a[i], j = i;
      while (j >= gap && a[j - gap] > t) { a[j] = a[j - gap]; j -= gap; }
      a[j] = t;
    }
}`,
    python: `def shell_sort(a: list[int]) -> None:
  gap = len(a) // 2
  while gap > 0:
    for i in range(gap, len(a)):
      t, j = a[i], i
      while j >= gap and a[j - gap] > t:
        a[j] = a[j - gap]; j -= gap
      a[j] = t
    gap //= 2`,
    rust: `fn shell_sort(a: &mut [i32]) {
  let mut gap = a.len() / 2;
  while gap > 0 {
    for i in gap..a.len() {
      let mut j = i;
      while j >= gap && a[j - gap] > a[j] { a.swap(j, j - gap); j -= gap; }
    }
    gap /= 2;
  }
}`,
    ts: `function shellSort(a: number[]): number[] {
  for (let gap = Math.floor(a.length / 2); gap > 0; gap = Math.floor(gap / 2))
    for (let i = gap; i < a.length; i++) {
      const t = a[i]; let j = i;
      while (j >= gap && a[j - gap] > t) { a[j] = a[j - gap]; j -= gap; }
      a[j] = t;
    }
  return a;
}`,
    go: `func shellSort(a []int) {
  for gap := len(a)/2; gap > 0; gap /= 2 {
    for i := gap; i < len(a); i++ {
      t, j := a[i], i
      for j >= gap && a[j-gap] > t { a[j] = a[j-gap]; j -= gap }
      a[j] = t
    }
  }
}`,
    tags: { init: [1], gap: [2, 3], compare: [5, 6], shift: [6, 7], done: [8] },
  }),

  'counting-sort': buildCodeMap({
    pseudocode: `procedure countingSort(A, maxVal):
  count ← array of zeros [0..maxVal]
  for each x in A do
    count[x] ← count[x] + 1
  output ← []
  for val ← 0 to maxVal do
    repeat count[val] times: append val to output`,
    c: `void countingSort(int a[], int n, int k) {
  int count[k + 1]; memset(count, 0, sizeof(count));
  for (int i = 0; i < n; i++) count[a[i]]++;
  int idx = 0;
  for (int v = 0; v <= k; v++)
    while (count[v]-- > 0) a[idx++] = v;
}`,
    cpp: `void countingSort(vector<int>& a, int k) {
  vector<int> count(k + 1, 0);
  for (int x : a) count[x]++;
  int idx = 0;
  for (int v = 0; v <= k; ++v)
    while (count[v]-- > 0) a[idx++] = v;
}`,
    java: `static void countingSort(int[] a, int k) {
  int[] count = new int[k + 1];
  for (int x : a) count[x]++;
  int idx = 0;
  for (int v = 0; v <= k; v++)
    while (count[v]-- > 0) a[idx++] = v;
}`,
    python: `def counting_sort(a: list[int], k: int) -> list[int]:
  count = [0] * (k + 1)
  for x in a:
    count[x] += 1
  out = []
  for v in range(k + 1):
    out.extend([v] * count[v])
  return out`,
    rust: `fn counting_sort(a: &[usize], k: usize) -> Vec<usize> {
  let mut count = vec![0usize; k + 1];
  for &x in a { count[x] += 1; }
  let mut out = Vec::with_capacity(a.len());
  for (v, &c) in count.iter().enumerate() {
    for _ in 0..c { out.push(v); }
  }
  out
}`,
    ts: `function countingSort(a: number[], k: number): number[] {
  const count = new Array(k + 1).fill(0);
  for (const x of a) count[x]++;
  const out: number[] = [];
  for (let v = 0; v <= k; v++)
    while (count[v]-- > 0) out.push(v);
  return out;
}`,
    go: `func countingSort(a []int, k int) []int {
  count := make([]int, k+1)
  for _, x := range a { count[x]++ }
  out := make([]int, 0, len(a))
  for v, c := range count {
    for i := 0; i < c; i++ { out = append(out, v) }
  }
  return out
}`,
    tags: { init: [1, 2], count: [3, 4], emit: [6, 7], done: [7] },
  }),

  'radix-sort': buildCodeMap({
    pseudocode: `procedure radixSort(A):
  exp ← 1
  while max(A) / exp > 0 do
    buckets ← 10 empty lanes [0..9]
    for each x in A do
      digit ← floor(x / exp) mod 10
      append x to buckets[digit]
    A ← concatenate(buckets[0..9])
    exp ← exp * 10`,
    c: `void radixSort(int a[], int n) {
  int m = getMax(a, n);
  for (int exp = 1; m / exp > 0; exp *= 10)
    countingPassByDigit(a, n, exp);
}`,
    cpp: `void radixSort(vector<int>& a) {
  int m = *max_element(a.begin(), a.end());
  for (int exp = 1; m / exp > 0; exp *= 10) {
    vector<vector<int>> buckets(10);
    for (int x : a) buckets[(x / exp) % 10].push_back(x);
    int k = 0;
    for (auto& b : buckets) for (int x : b) a[k++] = x;
  }
}`,
    java: `static void radixSort(int[] a) {
  int m = Arrays.stream(a).max().orElse(0);
  for (int exp = 1; m / exp > 0; exp *= 10) {
    List<Integer>[] b = new List[10];
    for (int i = 0; i < 10; i++) b[i] = new ArrayList<>();
    for (int x : a) b[(x / exp) % 10].add(x);
    int k = 0; for (var lane : b) for (int x : lane) a[k++] = x;
  }
}`,
    python: `def radix_sort(a: list[int]) -> None:
  exp, m = 1, max(a, default=0)
  while m // exp > 0:
    buckets = [[] for _ in range(10)]
    for x in a:
      buckets[(x // exp) % 10].append(x)
    a[:] = [x for b in buckets for x in b]
    exp *= 10`,
    rust: `fn radix_sort(a: &mut Vec<u32>) {
  let max = *a.iter().max().unwrap_or(&0);
  let mut exp = 1;
  while max / exp > 0 {
    let mut b = vec![Vec::new(); 10];
    for &x in a.iter() { b[((x / exp) % 10) as usize].push(x); }
    *a = b.into_iter().flatten().collect();
    exp *= 10;
  }
}`,
    ts: `function radixSort(a: number[]): number[] {
  const max = Math.max(...a, 0);
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    const b: number[][] = Array.from({ length: 10 }, () => []);
    for (const x of a) b[Math.floor(x / exp) % 10].push(x);
    a = b.flat();
  }
  return a;
}`,
    go: `func radixSort(a []int) {
  max := maxVal(a)
  for exp := 1; max/exp > 0; exp *= 10 {
    buckets := make([][]int, 10)
    for _, x := range a { d := (x / exp) % 10; buckets[d] = append(buckets[d], x) }
    idx := 0
    for _, b := range buckets { for _, x := range b { a[idx] = x; idx++ } }
  }
}`,
    tags: { pass: [2, 3], distribute: [5, 6], collect: [7, 8], done: [8] },
  }),

  'bucket-sort': buildCodeMap({
    pseudocode: `procedure bucketSort(A, k):
  buckets ← k empty range lists
  for each x in A do
    idx ← floor((x - min) / span * k)
    append x to buckets[idx]
  for each b in buckets do sort(b)
  return concatenate(buckets)`,
    c: `void bucketSort(int a[], int n, int k) {
  int mn = a[0], mx = a[0];
  for (int i = 1; i < n; i++) { if (a[i] < mn) mn = a[i]; if (a[i] > mx) mx = a[i]; }
  int span = (mx - mn + 1) > 1 ? (mx - mn + 1) : 1;
  int buckets[k][n], cnt[k]; memset(cnt, 0, sizeof(cnt));
  for (int i = 0; i < n; i++) {
    int bi = ((a[i] - mn) * k) / span; if (bi >= k) bi = k - 1;
    buckets[bi][cnt[bi]++] = a[i];
  }
  int idx = 0;
  for (int b = 0; b < k; b++) {
    insertionSort(buckets[b], cnt[b]);
    for (int j = 0; j < cnt[b]; j++) a[idx++] = buckets[b][j];
  }
}`,
    cpp: `void bucketSort(vector<int>& a, int k) {
  auto [mn, mx] = minmax_element(a.begin(), a.end());
  vector<vector<int>> buckets(k);
  int span = max(1, *mx - *mn + 1);
  for (int x : a) buckets[min(k - 1, (x - *mn) * k / span)].push_back(x);
  int idx = 0;
  for (auto& b : buckets) { sort(b.begin(), b.end()); for (int x : b) a[idx++] = x; }
}`,
    java: `static void bucketSort(int[] a, int k) {
  int mn = Arrays.stream(a).min().orElse(0), mx = Arrays.stream(a).max().orElse(0);
  List<Integer>[] b = new List[k];
  for (int i = 0; i < k; i++) b[i] = new ArrayList<>();
  int span = Math.max(1, mx - mn + 1);
  for (int x : a) b[Math.min(k - 1, (x - mn) * k / span)].add(x);
  int idx = 0; for (var lane : b) { Collections.sort(lane); for (int x : lane) a[idx++] = x; }
}`,
    python: `def bucket_sort(a: list[int], k: int = 5) -> list[int]:
  mn, mx = min(a), max(a)
  span = max(1, mx - mn + 1)
  buckets = [[] for _ in range(k)]
  for x in a:
    buckets[min(k - 1, (x - mn) * k // span)].append(x)
  return [x for b in buckets for x in sorted(b)]`,
    rust: `fn bucket_sort(a: &[i32], k: usize) -> Vec<i32> {
  let (&mn, &mx) = (a.iter().min().unwrap(), a.iter().max().unwrap());
  let span = (mx - mn + 1).max(1);
  let mut b = vec![Vec::new(); k];
  for &x in a { b[((x - mn) as usize * k / span as usize).min(k - 1)].push(x); }
  b.into_iter().flat_map(|mut v| { v.sort(); v }).collect()
}`,
    ts: `function bucketSort(a: number[], k = 5): number[] {
  const mn = Math.min(...a), mx = Math.max(...a);
  const span = Math.max(1, mx - mn + 1);
  const b: number[][] = Array.from({ length: k }, () => []);
  for (const x of a) b[Math.min(k - 1, Math.floor(((x - mn) / span) * k))].push(x);
  return b.flatMap((lane) => lane.sort((x, y) => x - y));
}`,
    go: `func bucketSort(a []int, k int) []int {
  mn, mx := minMax(a)
  span := max(1, mx-mn+1)
  buckets := make([][]int, k)
  for _, x := range a { idx := min(k-1, (x-mn)*k/span); buckets[idx] = append(buckets[idx], x) }
  var out []int
  for _, b := range buckets { sort.Ints(b); out = append(out, b...) }
  return out
}`,
    tags: { init: [1, 2], scatter: [4, 5], 'sort-bucket': [6, 7], done: [7] },
  }),

  'timsort': buildCodeMap({
    pseudocode: `procedure timsort(A, RUN):
  for start ← 0 to n - 1 step RUN do
    insertionSort(A, start, min(start + RUN - 1, n - 1))
  size ← RUN
  while size < n do
    for left ← 0 to n - 1 step 2 * size do
      mergeRuns(A, left, left + size - 1, left + 2*size - 1)
    size ← size * 2`,
    c: `void timSort(int a[], int n) {
  int RUN = 4;
  for (int i = 0; i < n; i += RUN) insertionSort(a, i, min(i + RUN - 1, n - 1));
  for (int sz = RUN; sz < n; sz *= 2)
    for (int l = 0; l < n; l += 2 * sz)
      merge(a, l, min(l + sz - 1, n - 1), min(l + 2*sz - 1, n - 1));
}`,
    cpp: `void timSort(vector<int>& a) {
  const int RUN = 4, n = a.size();
  for (int i = 0; i < n; i += RUN) insertionSort(a, i, min(i + RUN - 1, n - 1));
  for (int sz = RUN; sz < n; sz *= 2)
    for (int l = 0; l < n; l += 2 * sz)
      inplace_merge(a.begin() + l, a.begin() + min(l + sz, n), a.begin() + min(l + 2*sz, n));
}`,
    java: `static void timSort(int[] a) {
  int RUN = 4, n = a.length;
  for (int i = 0; i < n; i += RUN) insertionSort(a, i, Math.min(i + RUN - 1, n - 1));
  for (int sz = RUN; sz < n; sz *= 2)
    for (int l = 0; l < n; l += 2 * sz)
      merge(a, l, Math.min(l + sz - 1, n - 1), Math.min(l + 2*sz - 1, n - 1));
}`,
    python: `def timsort(a: list[int], RUN: int = 4) -> None:
  n = len(a)
  for start in range(0, n, RUN):
    insertion_sort_range(a, start, min(start + RUN - 1, n - 1))
  size = RUN
  while size < n:
    for left in range(0, n, 2 * size):
      merge(a, left, min(left + size - 1, n - 1), min(left + 2 * size - 1, n - 1))
    size *= 2`,
    rust: `fn timsort(a: &mut [i32]) {
  let run = 4; let n = a.len();
  for s in (0..n).step_by(run) { a[s..(s + run).min(n)].sort(); }
  let mut sz = run;
  while sz < n {
    for l in (0..n).step_by(2 * sz) { merge(a, l, (l + sz).min(n), (l + 2 * sz).min(n)); }
    sz *= 2;
  }
}`,
    ts: `function timsort(a: number[], RUN = 4): number[] {
  const n = a.length;
  for (let i = 0; i < n; i += RUN) insertionSortRange(a, i, Math.min(i + RUN - 1, n - 1));
  for (let sz = RUN; sz < n; sz *= 2)
    for (let l = 0; l < n; l += 2 * sz)
      merge(a, l, Math.min(l + sz - 1, n - 1), Math.min(l + 2 * sz - 1, n - 1));
  return a;
}`,
    go: `func timsort(a []int) {
  run, n := 4, len(a)
  for i := 0; i < n; i += run { insertionSortRange(a, i, min(i+run-1, n-1)) }
  for sz := run; sz < n; sz *= 2 {
    for l := 0; l < n; l += 2 * sz { merge(a, l, min(l+sz-1, n-1), min(l+2*sz-1, n-1)) }
  }
}`,
    tags: { init: [1], 'insertion-run': [2, 3], 'merge-runs': [5, 6, 7], done: [8] },
  }),

  'introsort': buildCodeMap({
    pseudocode: `procedure introsort(A, l, r, depthLimit):
  if r - l + 1 <= 16 then insertionSort(A, l, r); return
  if depthLimit == 0 then heapSort(A, l, r); return
  p ← partition(A, l, r)
  introsort(A, l, p - 1, depthLimit - 1)
  introsort(A, p + 1, r, depthLimit - 1)`,
    c: `void introsort(int a[], int l, int r, int depth) {
  if (r - l + 1 <= 16) { insertionSort(a, l, r); return; }
  if (depth == 0) { heapSortRange(a, l, r); return; }
  int p = partition(a, l, r);
  introsort(a, l, p - 1, depth - 1);
  introsort(a, p + 1, r, depth - 1);
}`,
    cpp: `void introsort(vector<int>& a, int l, int r, int depth) {
  if (r - l + 1 <= 16) { insertionSort(a, l, r); return; }
  if (depth == 0) { make_heap(a.begin()+l, a.begin()+r+1); sort_heap(a.begin()+l, a.begin()+r+1); return; }
  int p = partition(a, l, r);
  introsort(a, l, p - 1, depth - 1);
  introsort(a, p + 1, r, depth - 1);
}`,
    java: `static void introsort(int[] a, int l, int r, int depth) {
  if (r - l + 1 <= 16) { insertionSort(a, l, r); return; }
  if (depth == 0) { heapSortRange(a, l, r); return; }
  int p = partition(a, l, r);
  introsort(a, l, p - 1, depth - 1);
  introsort(a, p + 1, r, depth - 1);
}`,
    python: `def introsort(a: list[int], l: int, r: int, depth: int) -> None:
  if r - l + 1 <= 16:
    insertion_sort(a, l, r); return
  if depth == 0:
    heap_sort(a, l, r); return
  p = partition(a, l, r)
  introsort(a, l, p - 1, depth - 1)
  introsort(a, p + 1, r, depth - 1)`,
    rust: `fn introsort(a: &mut [i32], depth: u32) {
  if a.len() <= 16 { insertion_sort(a); return; }
  if depth == 0 { heap_sort(a); return; }
  let p = partition(a);
  introsort(&mut a[..p], depth - 1);
  introsort(&mut a[p + 1..], depth - 1);
}`,
    ts: `function introsort(a: number[], l: number, r: number, depth: number) {
  if (r - l + 1 <= 16) { insertionSortRange(a, l, r); return; }
  if (depth === 0) { heapSortRange(a, l, r); return; }
  const p = partition(a, l, r);
  introsort(a, l, p - 1, depth - 1);
  introsort(a, p + 1, r, depth - 1);
}`,
    go: `func introsort(a []int, l, r, depth int) {
  if r-l+1 <= 16 { insertionSortRange(a, l, r); return }
  if depth == 0 { heapSortRange(a, l, r); return }
  p := partition(a, l, r)
  introsort(a, l, p-1, depth-1)
  introsort(a, p+1, r, depth-1)
}`,
    tags: { init: [1], 'insertion-fallback': [2], 'heap-fallback': [3], quicksort: [4, 5, 6], done: [6] },
  }),
};
