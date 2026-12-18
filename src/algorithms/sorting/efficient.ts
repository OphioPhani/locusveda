import { StepFrame } from '../../types/algorithm';
import { makeArrayFrame, pushFrame } from '../helpers';

export function generateMergeSort(inputArr: number[]): StepFrame[] {
  const arr = [...inputArr];
  const n = arr.length;
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      narration: `Initialize Merge Sort on [${arr.join(', ')}].`,
      codeTag: 'init',
      comparisons,
      writes,
      auxSpace: 'O(n)',
    })
  );

  function mergeSort(l: number, r: number) {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        range: [l, r],
        pivotOrTarget: [m],
        labels: { [l]: 'L', [m]: 'mid', [r]: 'R' },
        narration: `Divide range [${l}..${r}] at midpoint ${m}.`,
        codeTag: 'divide',
        comparisons,
        writes,
        auxSpace: 'O(n)',
      })
    );

    mergeSort(l, m);
    mergeSort(m + 1, r);

    const left = arr.slice(l, m + 1);
    const right = arr.slice(m + 1, r + 1);
    let i = 0;
    let j = 0;
    let k = l;

    while (i < left.length && j < right.length) {
      comparisons++;
      const takeLeft = left[i] <= right[j];
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          range: [l, r],
          active: [l + i, m + 1 + j],
          pivotOrTarget: [k],
          labels: { [k]: 'write' },
          narration: `Merge [${l}..${r}]: compare left (${left[i]}) vs right (${right[j]}) → pick ${
            takeLeft ? left[i] : right[j]
          }.`,
          codeTag: 'merge-compare',
          comparisons,
          writes,
          auxSpace: 'O(n)',
        })
      );
      arr[k] = takeLeft ? left[i++] : right[j++];
      writes++;
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          range: [l, r],
          done: [k],
          narration: `Write ${arr[k]} into index ${k}.`,
          codeTag: 'merge-write',
          comparisons,
          writes,
          auxSpace: 'O(n)',
        })
      );
      k++;
    }

    while (i < left.length) {
      arr[k] = left[i++];
      writes++;
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          range: [l, r],
          done: [k],
          narration: `Copy remaining left element ${arr[k]} to index ${k}.`,
          codeTag: 'merge-write',
          comparisons,
          writes,
          auxSpace: 'O(n)',
        })
      );
      k++;
    }

    while (j < right.length) {
      arr[k] = right[j++];
      writes++;
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          range: [l, r],
          done: [k],
          narration: `Copy remaining right element ${arr[k]} to index ${k}.`,
          codeTag: 'merge-write',
          comparisons,
          writes,
          auxSpace: 'O(n)',
        })
      );
      k++;
    }
  }

  mergeSort(0, n - 1);

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      done: Array.from({ length: n }, (_, idx) => idx),
      narration: `Merge Sort complete! Sorted array: [${arr.join(', ')}].`,
      codeTag: 'done',
      comparisons,
      writes,
      auxSpace: 'O(n)',
    })
  );
  return frames;
}

export function generateQuickSort(inputArr: number[]): StepFrame[] {
  const arr = [...inputArr];
  const n = arr.length;
  const frames: StepFrame[] = [];
  const done = new Set<number>();
  let comparisons = 0;
  let writes = 0;

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      narration: `Initialize Quick Sort (Lomuto partition) on [${arr.join(', ')}].`,
      codeTag: 'init',
      comparisons,
      writes,
      auxSpace: 'O(log n)',
    })
  );

  function quickSort(low: number, high: number) {
    if (low > high) return;
    if (low === high) {
      done.add(low);
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          done: [...done],
          narration: `Single element at index ${low} (${arr[low]}) is in final position.`,
          codeTag: 'base',
          comparisons,
          writes,
          auxSpace: 'O(log n)',
        })
      );
      return;
    }

    const pivot = arr[high];
    let i = low - 1;
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        range: [low, high],
        pivotOrTarget: [high],
        done: [...done],
        labels: { [high]: `pivot=${pivot}` },
        narration: `Partition [${low}..${high}]: choose pivot = arr[${high}] (${pivot}).`,
        codeTag: 'pivot',
        comparisons,
        writes,
        auxSpace: 'O(log n)',
      })
    );

    for (let j = low; j < high; j++) {
      comparisons++;
      const le = arr[j] <= pivot;
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          range: [low, high],
          active: [j],
          pivotOrTarget: [high],
          done: [...done],
          labels: { [high]: 'P', [j]: 'j', ...(i >= low ? { [i]: 'i' } : {}) },
          narration: `Compare arr[${j}] (${arr[j]}) ≤ pivot (${pivot})? ${le ? 'Yes, advance partition boundary.' : 'No, leave in > pivot region.'}`,
          codeTag: 'compare',
          comparisons,
          writes,
          auxSpace: 'O(log n)',
        })
      );
      if (le) {
        i++;
        if (i !== j) {
          pushFrame(
            frames,
            makeArrayFrame(arr, {
              range: [low, high],
              active: [i, j],
              pivotOrTarget: [high],
              done: [...done],
              narration: `Swap arr[${i}] (${arr[i]}) and arr[${j}] (${arr[j]}) to grow ≤ pivot region.`,
              codeTag: 'swap',
              comparisons,
              writes,
              auxSpace: 'O(log n)',
              expectedAction: {
                type: 'swap',
                targets: [i, j],
                prompt: `Swap indices ${i} and ${j} so ${arr[j]} moves to the ≤ pivot (${pivot}) partition.`,
                hint: `Click indices ${i} and ${j}.`,
              },
            })
          );
          [arr[i], arr[j]] = [arr[j], arr[i]];
          writes += 2;
          pushFrame(
            frames,
            makeArrayFrame(arr, {
              range: [low, high],
              swapOrReject: [i, j],
              swapPair: [i, j],
              pivotOrTarget: [high],
              done: [...done],
              narration: `Swapped indices ${i} and ${j}.`,
              codeTag: 'swap',
              comparisons,
              writes,
              auxSpace: 'O(log n)',
            })
          );
        }
      }
    }

    const pIdx = i + 1;
    if (pIdx !== high) {
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          range: [low, high],
          active: [pIdx, high],
          pivotOrTarget: [high],
          done: [...done],
          narration: `Place pivot ${pivot} into its final index ${pIdx} by swapping ${pIdx} and ${high}.`,
          codeTag: 'pivot-swap',
          comparisons,
          writes,
          auxSpace: 'O(log n)',
          expectedAction: {
            type: 'swap',
            targets: [pIdx, high],
            prompt: `Swap pivot at index ${high} (${pivot}) into its partition slot ${pIdx}.`,
            hint: `Click indices ${pIdx} and ${high}.`,
          },
        })
      );
      [arr[pIdx], arr[high]] = [arr[high], arr[pIdx]];
      writes += 2;
    }
    done.add(pIdx);
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        range: [low, high],
        done: [...done],
        narration: `Pivot ${arr[pIdx]} locked at index ${pIdx}. Recurse on [${low}..${pIdx - 1}] and [${pIdx + 1}..${high}].`,
        codeTag: 'pivot-swap',
        comparisons,
        writes,
        auxSpace: 'O(log n)',
      })
    );

    quickSort(low, pIdx - 1);
    quickSort(pIdx + 1, high);
  }

  quickSort(0, n - 1);
  pushFrame(
    frames,
    makeArrayFrame(arr, {
      done: Array.from({ length: n }, (_, k) => k),
      narration: `Quick Sort complete! Sorted array: [${arr.join(', ')}].`,
      codeTag: 'done',
      comparisons,
      writes,
      auxSpace: 'O(log n)',
    })
  );
  return frames;
}

export function generateHeapSort(inputArr: number[]): StepFrame[] {
  const arr = [...inputArr];
  const n = arr.length;
  const frames: StepFrame[] = [];
  const done: number[] = [];
  let comparisons = 0;
  let writes = 0;

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      narration: `Initialize Heap Sort: first build a Max-Heap from [${arr.join(', ')}].`,
      codeTag: 'init',
      comparisons,
      writes,
    })
  );

  function heapify(heapSize: number, root: number) {
    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;

    if (left < heapSize) {
      comparisons++;
      if (arr[left] > arr[largest]) largest = left;
    }
    if (right < heapSize) {
      comparisons++;
      if (arr[right] > arr[largest]) largest = right;
    }

    pushFrame(
      frames,
      makeArrayFrame(arr, {
        range: [0, heapSize - 1],
        active: [root, ...(left < heapSize ? [left] : []), ...(right < heapSize ? [right] : [])],
        pivotOrTarget: [largest],
        done,
        labels: { [root]: 'root', [largest]: 'max' },
        narration: `Heapify node ${root} (${arr[root]}): largest among node & children is index ${largest} (${arr[largest]}).`,
        codeTag: 'heapify',
        comparisons,
        writes,
      })
    );

    if (largest !== root) {
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      writes += 2;
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          range: [0, heapSize - 1],
          swapOrReject: [root, largest],
          swapPair: [root, largest],
          done,
          narration: `Sift down: swapped index ${root} and ${largest}.`,
          codeTag: 'swap',
          comparisons,
          writes,
        })
      );
      heapify(heapSize, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  for (let end = n - 1; end > 0; end--) {
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        range: [0, end],
        active: [0, end],
        pivotOrTarget: [0],
        done,
        narration: `Extract max arr[0] (${arr[0]}) and swap with heap end index ${end} (${arr[end]}).`,
        codeTag: 'extract',
        comparisons,
        writes,
        expectedAction: {
          type: 'swap',
          targets: [0, end],
          prompt: `Extract max at index 0 (${arr[0]}) by swapping with index ${end}.`,
          hint: `Click index 0 and index ${end}.`,
        },
      })
    );
    [arr[0], arr[end]] = [arr[end], arr[0]];
    writes += 2;
    done.push(end);
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        swapOrReject: [0, end],
        swapPair: [0, end],
        done,
        narration: `Max element ${arr[end]} placed at final index ${end}. Restore heap on [0..${end - 1}].`,
        codeTag: 'extract',
        comparisons,
        writes,
      })
    );
    heapify(end, 0);
  }

  const allDone = Array.from({ length: n }, (_, k) => k);
  pushFrame(
    frames,
    makeArrayFrame(arr, {
      done: allDone,
      narration: `Heap Sort complete! Sorted array: [${arr.join(', ')}].`,
      codeTag: 'done',
      comparisons,
      writes,
    })
  );
  return frames;
}

export function generateShellSort(inputArr: number[]): StepFrame[] {
  const arr = [...inputArr];
  const n = arr.length;
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      narration: `Initialize Shell Sort on [${arr.join(', ')}] using halving gap sequence.`,
      codeTag: 'init',
      comparisons,
      writes,
    })
  );

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        narration: `Start gapped insertion phase with gap = ${gap}.`,
        codeTag: 'gap',
        comparisons,
        writes,
      })
    );

    for (let i = gap; i < n; i++) {
      const temp = arr[i];
      let j = i;
      while (j >= gap) {
        comparisons++;
        const needShift = arr[j - gap] > temp;
        pushFrame(
          frames,
          makeArrayFrame(arr, {
            active: [j - gap, j],
            pivotOrTarget: [j],
            labels: { [j - gap]: `j-${gap}`, [j]: `j` },
            narration: `Gap ${gap}: compare arr[${j - gap}] (${arr[j - gap]}) and temp (${temp}).`,
            codeTag: 'compare',
            comparisons,
            writes,
          })
        );
        if (!needShift) break;
        arr[j] = arr[j - gap];
        arr[j - gap] = temp;
        writes++;
        pushFrame(
          frames,
          makeArrayFrame(arr, {
            swapOrReject: [j - gap, j],
            swapPair: [j - gap, j],
            narration: `Gap-swapped indices ${j - gap} and ${j}.`,
            codeTag: 'shift',
            comparisons,
            writes,
          })
        );
        j -= gap;
      }
      arr[j] = temp;
    }
  }

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      done: Array.from({ length: n }, (_, k) => k),
      narration: `Shell Sort complete! Sorted array: [${arr.join(', ')}].`,
      codeTag: 'done',
      comparisons,
      writes,
    })
  );
  return frames;
}
