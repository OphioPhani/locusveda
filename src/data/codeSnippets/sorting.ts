import { AlgorithmCodeMap, CodeImpl } from '../../types/algorithm';

function make8Lang(
  pseudo: CodeImpl,
  c: CodeImpl,
  cpp: CodeImpl,
  java: CodeImpl,
  python: CodeImpl,
  rust: CodeImpl,
  ts: CodeImpl,
  go: CodeImpl
): AlgorithmCodeMap {
  return {
    pseudocode: pseudo,
    c,
    cpp,
    java,
    python,
    rust,
    ts,
    go,
  };
}

export const SORTING_CODES: Record<string, AlgorithmCodeMap> = {
  'bubble-sort': make8Lang(
    {
      code: `procedure bubbleSort(A):
  n ← length(A)
  for i ← 0 to n - 2 do
    swapped ← false
    for j ← 0 to n - 2 - i do
      if A[j] > A[j + 1] then
        swap(A[j], A[j + 1])
        swapped ← true
    if not swapped then break`,
      tagLines: { init: [1, 2], compare: [6], swap: [7, 8], 'pass-done': [4, 9], done: [9] },
    },
    {
      code: `void bubbleSort(int a[], int n) {
  for (int i = 0; i < n - 1; i++) {
    int swapped = 0;
    for (int j = 0; j < n - 1 - i; j++) {
      if (a[j] > a[j + 1]) {
        int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
        swapped = 1;
      }
    }
    if (!swapped) break;
  }
}`,
      tagLines: { init: [1], compare: [5], swap: [6, 7], 'pass-done': [10], done: [10] },
    },
    {
      code: `void bubbleSort(vector<int>& a) {
  int n = a.size();
  for (int i = 0; i < n - 1; ++i) {
    bool swapped = false;
    for (int j = 0; j < n - 1 - i; ++j) {
      if (a[j] > a[j + 1]) {
        swap(a[j], a[j + 1]);
        swapped = true;
      }
    }
    if (!swapped) break;
  }
}`,
      tagLines: { init: [1, 2], compare: [6], swap: [7, 8], 'pass-done': [11], done: [11] },
    },
    {
      code: `static void bubbleSort(int[] a) {
  int n = a.length;
  for (int i = 0; i < n - 1; i++) {
    boolean swapped = false;
    for (int j = 0; j < n - 1 - i; j++) {
      if (a[j] > a[j + 1]) {
        int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
        swapped = true;
      }
    }
    if (!swapped) break;
  }
}`,
      tagLines: { init: [1, 2], compare: [6], swap: [7, 8], 'pass-done': [11], done: [11] },
    },
    {
      code: `def bubble_sort(arr: list[int]) -> None:
  n = len(arr)
  for i in range(n - 1):
    swapped = False
    for j in range(n - 1 - i):
      if arr[j] > arr[j + 1]:
        arr[j], arr[j + 1] = arr[j + 1], arr[j]
        swapped = True
    if not swapped:
      break`,
      tagLines: { init: [1, 2], compare: [6], swap: [7, 8], 'pass-done': [9, 10], done: [10] },
    },
    {
      code: `fn bubble_sort(a: &mut [i32]) {
  let n = a.len();
  for i in 0..n.saturating_sub(1) {
    let mut swapped = false;
    for j in 0..(n - 1 - i) {
      if a[j] > a[j + 1] {
        a.swap(j, j + 1);
        swapped = true;
      }
    }
    if !swapped { break; }
  }
}`,
      tagLines: { init: [1, 2], compare: [6], swap: [7, 8], 'pass-done': [11], done: [11] },
    },
    {
      code: `function bubbleSort(arr: number[]): number[] {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}`,
      tagLines: { init: [1, 2], compare: [6], swap: [7, 8], 'pass-done': [11], done: [13] },
    },
    {
      code: `func bubbleSort(a []int) {
  n := len(a)
  for i := 0; i < n-1; i++ {
    swapped := false
    for j := 0; j < n-1-i; j++ {
      if a[j] > a[j+1] {
        a[j], a[j+1] = a[j+1], a[j]
        swapped = true
      }
    }
    if !swapped { break }
  }
}`,
      tagLines: { init: [1, 2], compare: [6], swap: [7, 8], 'pass-done': [11], done: [11] },
    }
  ),

  'selection-sort': make8Lang(
    {
      code: `procedure selectionSort(A):
  for i ← 0 to n - 2 do
    minIdx ← i
    for j ← i + 1 to n - 1 do
      if A[j] < A[minIdx] then
        minIdx ← j
    swap(A[i], A[minIdx])`,
      tagLines: { init: [1], outer: [2, 3], compare: [5], 'update-min': [6], swap: [7], done: [7] },
    },
    {
      code: `void selectionSort(int a[], int n) {
  for (int i = 0; i < n - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < n; j++) {
      if (a[j] < a[minIdx]) minIdx = j;
    }
    int t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
  }
}`,
      tagLines: { init: [1], outer: [2, 3], compare: [5], 'update-min': [5], swap: [7], done: [8] },
    },
    {
      code: `void selectionSort(vector<int>& a) {
  for (int i = 0; i + 1 < (int)a.size(); ++i) {
    int minIdx = i;
    for (int j = i + 1; j < (int)a.size(); ++j)
      if (a[j] < a[minIdx]) minIdx = j;
    swap(a[i], a[minIdx]);
  }
}`,
      tagLines: { init: [1], outer: [2, 3], compare: [5], 'update-min': [5], swap: [6], done: [7] },
    },
    {
      code: `static void selectionSort(int[] a) {
  for (int i = 0; i < a.length - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < a.length; j++)
      if (a[j] < a[minIdx]) minIdx = j;
    int t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
  }
}`,
      tagLines: { init: [1], outer: [2, 3], compare: [5], 'update-min': [5], swap: [6], done: [7] },
    },
    {
      code: `def selection_sort(arr: list[int]) -> None:
  n = len(arr)
  for i in range(n - 1):
    min_idx = i
    for j in range(i + 1, n):
      if arr[j] < arr[min_idx]:
        min_idx = j
    arr[i], arr[min_idx] = arr[min_idx], arr[i]`,
      tagLines: { init: [1, 2], outer: [3, 4], compare: [6], 'update-min': [7], swap: [8], done: [8] },
    },
    {
      code: `fn selection_sort(a: &mut [i32]) {
  let n = a.len();
  for i in 0..n.saturating_sub(1) {
    let mut min_idx = i;
    for j in (i + 1)..n {
      if a[j] < a[min_idx] { min_idx = j; }
    }
    a.swap(i, min_idx);
  }
}`,
      tagLines: { init: [1, 2], outer: [3, 4], compare: [6], 'update-min': [6], swap: [8], done: [9] },
    },
    {
      code: `function selectionSort(arr: number[]): number[] {
  for (let i = 0; i < arr.length - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }
  return arr;
}`,
      tagLines: { init: [1], outer: [2, 3], compare: [5], 'update-min': [5], swap: [7], done: [9] },
    },
    {
      code: `func selectionSort(a []int) {
  for i := 0; i < len(a)-1; i++ {
    minIdx := i
    for j := i + 1; j < len(a); j++ {
      if a[j] < a[minIdx] { minIdx = j }
    }
    a[i], a[minIdx] = a[minIdx], a[i]
  }
}`,
      tagLines: { init: [1], outer: [2, 3], compare: [5], 'update-min': [5], swap: [7], done: [8] },
    }
  ),

  'insertion-sort': make8Lang(
    {
      code: `procedure insertionSort(A):
  for i ← 1 to n - 1 do
    key ← A[i]
    j ← i - 1
    while j ≥ 0 and A[j] > key do
      A[j + 1] ← A[j]
      j ← j - 1
    A[j + 1] ← key`,
      tagLines: { init: [1], 'pick-key': [3, 4], compare: [5], shift: [6, 7], insert: [8], done: [8] },
    },
    {
      code: `void insertionSort(int a[], int n) {
  for (int i = 1; i < n; i++) {
    int key = a[i], j = i - 1;
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = key;
  }
}`,
      tagLines: { init: [1], 'pick-key': [3], compare: [4], shift: [5, 6], insert: [8], done: [9] },
    },
    {
      code: `void insertionSort(vector<int>& a) {
  for (int i = 1; i < (int)a.size(); ++i) {
    int key = a[i], j = i - 1;
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      --j;
    }
    a[j + 1] = key;
  }
}`,
      tagLines: { init: [1], 'pick-key': [3], compare: [4], shift: [5, 6], insert: [8], done: [9] },
    },
    {
      code: `static void insertionSort(int[] a) {
  for (int i = 1; i < a.length; i++) {
    int key = a[i], j = i - 1;
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = key;
  }
}`,
      tagLines: { init: [1], 'pick-key': [3], compare: [4], shift: [5, 6], insert: [8], done: [9] },
    },
    {
      code: `def insertion_sort(arr: list[int]) -> None:
  for i in range(1, len(arr)):
    key = arr[i]
    j = i - 1
    while j >= 0 and arr[j] > key:
      arr[j + 1] = arr[j]
      j -= 1
    arr[j + 1] = key`,
      tagLines: { init: [1], 'pick-key': [3, 4], compare: [5], shift: [6, 7], insert: [8], done: [8] },
    },
    {
      code: `fn insertion_sort(a: &mut [i32]) {
  for i in 1..a.len() {
    let mut j = i;
    while j > 0 && a[j - 1] > a[j] {
      a.swap(j - 1, j);
      j -= 1;
    }
  }
}`,
      tagLines: { init: [1], 'pick-key': [3], compare: [4], shift: [5, 6], insert: [4], done: [8] },
    },
    {
      code: `function insertionSort(arr: number[]): number[] {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`,
      tagLines: { init: [1], 'pick-key': [3, 4], compare: [5], shift: [6, 7], insert: [9], done: [11] },
    },
    {
      code: `func insertionSort(a []int) {
  for i := 1; i < len(a); i++ {
    key, j := a[i], i-1
    for j >= 0 && a[j] > key {
      a[j+1] = a[j]
      j--
    }
    a[j+1] = key
  }
}`,
      tagLines: { init: [1], 'pick-key': [3], compare: [4], shift: [5, 6], insert: [8], done: [9] },
    }
  ),

  'merge-sort': make8Lang(
    {
      code: `procedure mergeSort(A, l, r):
  if l >= r then return
  mid ← floor((l + r) / 2)
  mergeSort(A, l, mid)
  mergeSort(A, mid + 1, r)
  merge(A, l, mid, r)
    // compare L[i] <= R[j]
    // write smaller to A[k]`,
      tagLines: { init: [1], divide: [3, 4, 5], 'merge-compare': [7], 'merge-write': [8], done: [6] },
    },
    {
      code: `void merge(int a[], int l, int m, int r) {
  // copy left & right subarrays, then merge
  while (i < n1 && j < n2)
    a[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
}
void mergeSort(int a[], int l, int r) {
  if (l >= r) return;
  int m = l + (r - l) / 2;
  mergeSort(a, l, m);
  mergeSort(a, m + 1, r);
  merge(a, l, m, r);
}`,
      tagLines: { init: [6], divide: [8, 9, 10], 'merge-compare': [3], 'merge-write': [4], done: [11] },
    },
    {
      code: `void mergeSort(vector<int>& a, int l, int r) {
  if (l >= r) return;
  int m = l + (r - l) / 2;
  mergeSort(a, l, m);
  mergeSort(a, m + 1, r);
  vector<int> tmp;
  int i = l, j = m + 1;
  while (i <= m && j <= r)
    tmp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);
  copy(tmp.begin(), tmp.end(), a.begin() + l);
}`,
      tagLines: { init: [1], divide: [3, 4, 5], 'merge-compare': [8, 9], 'merge-write': [10], done: [10] },
    },
    {
      code: `static void mergeSort(int[] a, int l, int r) {
  if (l >= r) return;
  int m = (l + r) >>> 1;
  mergeSort(a, l, m);
  mergeSort(a, m + 1, r);
  merge(a, l, m, r);
}`,
      tagLines: { init: [1], divide: [3, 4, 5], 'merge-compare': [6], 'merge-write': [6], done: [6] },
    },
    {
      code: `def merge_sort(arr: list[int]) -> list[int]:
  if len(arr) <= 1:
    return arr
  mid = len(arr) // 2
  left = merge_sort(arr[:mid])
  right = merge_sort(arr[mid:])
  return merge(left, right)`,
      tagLines: { init: [1], divide: [4, 5, 6], 'merge-compare': [7], 'merge-write': [7], done: [7] },
    },
    {
      code: `fn merge_sort(a: &mut [i32]) {
  let n = a.len();
  if n <= 1 { return; }
  let mid = n / 2;
  merge_sort(&mut a[..mid]);
  merge_sort(&mut a[mid..]);
  let mut merged = Vec::with_capacity(n);
  // merge halves into merged, then copy_from_slice
}`,
      tagLines: { init: [1], divide: [4, 5, 6], 'merge-compare': [7], 'merge-write': [8], done: [8] },
    },
    {
      code: `function mergeSort(arr: number[]): number[] {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}`,
      tagLines: { init: [1], divide: [3, 4, 5], 'merge-compare': [6], 'merge-write': [6], done: [6] },
    },
    {
      code: `func mergeSort(a []int) []int {
  if len(a) <= 1 { return a }
  mid := len(a) / 2
  left := mergeSort(a[:mid])
  right := mergeSort(a[mid:])
  return merge(left, right)
}`,
      tagLines: { init: [1], divide: [3, 4, 5], 'merge-compare': [6], 'merge-write': [6], done: [6] },
    }
  ),

  'quick-sort': make8Lang(
    {
      code: `procedure quickSort(A, low, high):
  if low < high then
    p ← partition(A, low, high)
    quickSort(A, low, p - 1)
    quickSort(A, p + 1, high)

procedure partition(A, low, high):
  pivot ← A[high]; i ← low - 1
  for j ← low to high - 1 do
    if A[j] <= pivot then
      i ← i + 1; swap(A[i], A[j])
  swap(A[i + 1], A[high]); return i + 1`,
      tagLines: { init: [1], base: [2], pivot: [8], compare: [10], swap: [11], 'pivot-swap': [12], done: [5] },
    },
    {
      code: `int partition(int a[], int low, int high) {
  int pivot = a[high], i = low - 1;
  for (int j = low; j < high; j++) {
    if (a[j] <= pivot) {
      i++; swap(&a[i], &a[j]);
    }
  }
  swap(&a[i + 1], &a[high]);
  return i + 1;
}`,
      tagLines: { init: [1], base: [1], pivot: [2], compare: [4], swap: [5], 'pivot-swap': [8, 9], done: [9] },
    },
    {
      code: `int partition(vector<int>& a, int low, int high) {
  int pivot = a[high], i = low - 1;
  for (int j = low; j < high; ++j) {
    if (a[j] <= pivot) swap(a[++i], a[j]);
  }
  swap(a[i + 1], a[high]);
  return i + 1;
}`,
      tagLines: { init: [1], base: [1], pivot: [2], compare: [4], swap: [4], 'pivot-swap': [6, 7], done: [7] },
    },
    {
      code: `static int partition(int[] a, int low, int high) {
  int pivot = a[high], i = low - 1;
  for (int j = low; j < high; j++) {
    if (a[j] <= pivot) { i++; swap(a, i, j); }
  }
  swap(a, i + 1, high);
  return i + 1;
}`,
      tagLines: { init: [1], base: [1], pivot: [2], compare: [4], swap: [4], 'pivot-swap': [6, 7], done: [7] },
    },
    {
      code: `def quick_sort(a: list[int], low: int, high: int) -> None:
  if low < high:
    pivot, i = a[high], low - 1
    for j in range(low, high):
      if a[j] <= pivot:
        i += 1
        a[i], a[j] = a[j], a[i]
    a[i + 1], a[high] = a[high], a[i + 1]
    p = i + 1
    quick_sort(a, low, p - 1)
    quick_sort(a, p + 1, high)`,
      tagLines: { init: [1], base: [2], pivot: [3], compare: [5], swap: [6, 7], 'pivot-swap': [8, 9], done: [11] },
    },
    {
      code: `fn partition(a: &mut [i32]) -> usize {
  let hi = a.len() - 1;
  let pivot = a[hi];
  let mut i = 0;
  for j in 0..hi {
    if a[j] <= pivot { a.swap(i, j); i += 1; }
  }
  a.swap(i, hi);
  i
}`,
      tagLines: { init: [1], base: [1], pivot: [3], compare: [6], swap: [6], 'pivot-swap': [8, 9], done: [9] },
    },
    {
      code: `function quickSort(a: number[], low = 0, high = a.length - 1) {
  if (low >= high) return;
  const pivot = a[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (a[j] <= pivot) { i++; [a[i], a[j]] = [a[j], a[i]]; }
  }
  [a[i + 1], a[high]] = [a[high], a[i + 1]];
  quickSort(a, low, i);
  quickSort(a, i + 2, high);
}`,
      tagLines: { init: [1], base: [2], pivot: [3], compare: [6], swap: [6], 'pivot-swap': [8], done: [10] },
    },
    {
      code: `func partition(a []int, low, high int) int {
  pivot, i := a[high], low-1
  for j := low; j < high; j++ {
    if a[j] <= pivot {
      i++; a[i], a[j] = a[j], a[i]
    }
  }
  a[i+1], a[high] = a[high], a[i+1]
  return i + 1
}`,
      tagLines: { init: [1], base: [1], pivot: [2], compare: [4], swap: [5], 'pivot-swap': [8, 9], done: [9] },
    }
  ),
};
