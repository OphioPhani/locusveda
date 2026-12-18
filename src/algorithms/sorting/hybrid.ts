import { StepFrame } from '../../types/algorithm';
import { makeArrayFrame, pushFrame } from '../helpers';

export function generateTimsort(inputArr: number[]): StepFrame[] {
  const arr = [...inputArr];
  const n = arr.length;
  const RUN = Math.min(4, Math.max(2, Math.floor(n / 2)));
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      narration: `Initialize Timsort (hybrid Insertion + Merge) with run size = ${RUN}.`,
      codeTag: 'init',
      comparisons,
      writes,
      auxSpace: 'O(n)',
    })
  );

  for (let start = 0; start < n; start += RUN) {
    const end = Math.min(start + RUN - 1, n - 1);
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        range: [start, end],
        narration: `Sort small run [${start}..${end}] using Insertion Sort.`,
        codeTag: 'insertion-run',
        comparisons,
        writes,
        auxSpace: 'O(n)',
      })
    );
    for (let i = start + 1; i <= end; i++) {
      const key = arr[i];
      let j = i - 1;
      while (j >= start) {
        comparisons++;
        if (arr[j] <= key) break;
        arr[j + 1] = arr[j];
        arr[j] = key;
        writes++;
        pushFrame(
          frames,
          makeArrayFrame(arr, {
            range: [start, end],
            swapOrReject: [j, j + 1],
            swapPair: [j, j + 1],
            narration: `Insertion shift inside run [${start}..${end}]: move ${key} to index ${j}.`,
            codeTag: 'insertion-run',
            comparisons,
            writes,
            auxSpace: 'O(n)',
          })
        );
        j--;
      }
    }
  }

  for (let size = RUN; size < n; size *= 2) {
    for (let left = 0; left < n; left += 2 * size) {
      const mid = Math.min(left + size - 1, n - 1);
      const right = Math.min(left + 2 * size - 1, n - 1);
      if (mid >= right) continue;
      const L = arr.slice(left, mid + 1);
      const R = arr.slice(mid + 1, right + 1);
      let i = 0;
      let j = 0;
      let k = left;
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          range: [left, right],
          pivotOrTarget: [mid],
          narration: `Merge sorted runs [${left}..${mid}] and [${mid + 1}..${right}].`,
          codeTag: 'merge-runs',
          comparisons,
          writes,
          auxSpace: 'O(n)',
        })
      );
      while (i < L.length && j < R.length) {
        comparisons++;
        const pick = L[i] <= R[j] ? L[i++] : R[j++];
        arr[k] = pick;
        writes++;
        pushFrame(
          frames,
          makeArrayFrame(arr, {
            range: [left, right],
            done: [k],
            narration: `Merge run write: arr[${k}] = ${pick}.`,
            codeTag: 'merge-runs',
            comparisons,
            writes,
            auxSpace: 'O(n)',
          })
        );
        k++;
      }
      while (i < L.length) {
        arr[k] = L[i++];
        writes++;
        k++;
      }
      while (j < R.length) {
        arr[k] = R[j++];
        writes++;
        k++;
      }
    }
  }

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      done: Array.from({ length: n }, (_, idx) => idx),
      narration: `Timsort complete! Sorted array: [${arr.join(', ')}].`,
      codeTag: 'done',
      comparisons,
      writes,
      auxSpace: 'O(n)',
    })
  );
  return frames;
}

export function generateIntrosort(inputArr: number[]): StepFrame[] {
  const arr = [...inputArr];
  const n = arr.length;
  const maxDepth = Math.max(2, Math.floor(2 * Math.log2(Math.max(2, n))));
  const frames: StepFrame[] = [];
  const done = new Set<number>();
  let comparisons = 0;
  let writes = 0;

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      narration: `Initialize Introsort (Quick + Heap fallback + Insertion) with depth limit = ${maxDepth}.`,
      codeTag: 'init',
      comparisons,
      writes,
      auxSpace: 'O(log n)',
    })
  );

  function insertionRange(l: number, r: number) {
    for (let i = l + 1; i <= r; i++) {
      const key = arr[i];
      let j = i - 1;
      while (j >= l) {
        comparisons++;
        if (arr[j] <= key) break;
        arr[j + 1] = arr[j];
        arr[j] = key;
        writes++;
        pushFrame(
          frames,
          makeArrayFrame(arr, {
            range: [l, r],
            swapOrReject: [j, j + 1],
            swapPair: [j, j + 1],
            done: [...done],
            narration: `Small partition [${l}..${r}] ≤ threshold: Insertion Sort shifts ${key} left.`,
            codeTag: 'insertion-fallback',
            comparisons,
            writes,
            auxSpace: 'O(log n)',
          })
        );
        j--;
      }
    }
    for (let k = l; k <= r; k++) done.add(k);
  }

  function heapRange(l: number, r: number) {
    const len = r - l + 1;
    const heapify = (size: number, root: number) => {
      let largest = root;
      const left = 2 * root + 1;
      const right = 2 * root + 2;
      if (left < size) {
        comparisons++;
        if (arr[l + left] > arr[l + largest]) largest = left;
      }
      if (right < size) {
        comparisons++;
        if (arr[l + right] > arr[l + largest]) largest = right;
      }
      if (largest !== root) {
        [arr[l + root], arr[l + largest]] = [arr[l + largest], arr[l + root]];
        writes += 2;
        pushFrame(
          frames,
          makeArrayFrame(arr, {
            range: [l, r],
            swapOrReject: [l + root, l + largest],
            swapPair: [l + root, l + largest],
            done: [...done],
            narration: `Depth limit reached → Heapsort fallback sifts [${l + root}] ↔ [${l + largest}].`,
            codeTag: 'heap-fallback',
            comparisons,
            writes,
            auxSpace: 'O(log n)',
          })
        );
        heapify(size, largest);
      }
    };
    for (let i = Math.floor(len / 2) - 1; i >= 0; i--) heapify(len, i);
    for (let end = len - 1; end > 0; end--) {
      [arr[l], arr[l + end]] = [arr[l + end], arr[l]];
      writes += 2;
      done.add(l + end);
      heapify(end, 0);
    }
    done.add(l);
  }

  function intro(l: number, r: number, depth: number) {
    if (l > r) return;
    const size = r - l + 1;
    if (size <= 4) {
      insertionRange(l, r);
      return;
    }
    if (depth === 0) {
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          range: [l, r],
          pivotOrTarget: [l],
          done: [...done],
          narration: `Recursion depth exhausted on [${l}..${r}] — switch to O(n log n) Heapsort!`,
          codeTag: 'heap-fallback',
          comparisons,
          writes,
          auxSpace: 'O(log n)',
        })
      );
      heapRange(l, r);
      return;
    }

    const pivot = arr[r];
    let i = l - 1;
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        range: [l, r],
        pivotOrTarget: [r],
        done: [...done],
        labels: { [r]: `P=${pivot}` },
        narration: `Quicksort partition [${l}..${r}] (depth left: ${depth}), pivot=${pivot}.`,
        codeTag: 'quicksort',
        comparisons,
        writes,
        auxSpace: 'O(log n)',
      })
    );
    for (let j = l; j < r; j++) {
      comparisons++;
      if (arr[j] <= pivot) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          writes += 2;
          pushFrame(
            frames,
            makeArrayFrame(arr, {
              range: [l, r],
              swapOrReject: [i, j],
              swapPair: [i, j],
              pivotOrTarget: [r],
              done: [...done],
              narration: `Partition swap indices ${i} and ${j}.`,
              codeTag: 'quicksort',
              comparisons,
              writes,
              auxSpace: 'O(log n)',
            })
          );
        }
      }
    }
    const p = i + 1;
    [arr[p], arr[r]] = [arr[r], arr[p]];
    writes += 2;
    done.add(p);
    intro(l, p - 1, depth - 1);
    intro(p + 1, r, depth - 1);
  }

  intro(0, n - 1, maxDepth);
  pushFrame(
    frames,
    makeArrayFrame(arr, {
      done: Array.from({ length: n }, (_, k) => k),
      narration: `Introsort complete! Sorted array: [${arr.join(', ')}].`,
      codeTag: 'done',
      comparisons,
      writes,
      auxSpace: 'O(log n)',
    })
  );
  return frames;
}
