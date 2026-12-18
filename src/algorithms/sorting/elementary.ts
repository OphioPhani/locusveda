import { StepFrame } from '../../types/algorithm';
import { makeArrayFrame, pushFrame } from '../helpers';

export function generateBubbleSort(inputArr: number[]): StepFrame[] {
  const arr = [...inputArr];
  const n = arr.length;
  const frames: StepFrame[] = [];
  const done: number[] = [];
  let comparisons = 0;
  let writes = 0;

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      narration: `Initialize Bubble Sort on [${arr.join(', ')}] (${n} elements).`,
      codeTag: 'init',
      comparisons,
      writes,
    })
  );

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      comparisons++;
      const needSwap = arr[j] > arr[j + 1];
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          active: [j, j + 1],
          done,
          labels: { [j]: 'j', [j + 1]: 'j+1' },
          narration: `Compare arr[${j}] (${arr[j]}) and arr[${j + 1}] (${arr[j + 1]}): ${
            needSwap ? `${arr[j]} > ${arr[j + 1]}, swap needed.` : `${arr[j]} ≤ ${arr[j + 1]}, keep order.`
          }`,
          codeTag: 'compare',
          comparisons,
          writes,
          expectedAction: needSwap
            ? {
                type: 'swap',
                targets: [j, j + 1],
                prompt: `Compare indices ${j} (${arr[j]}) and ${j + 1} (${arr[j + 1]}): click both to swap them.`,
                hint: `${arr[j]} > ${arr[j + 1]}, so they must swap.`,
              }
            : undefined,
        })
      );

      if (needSwap) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        writes += 2;
        swapped = true;
        pushFrame(
          frames,
          makeArrayFrame(arr, {
            swapOrReject: [j, j + 1],
            swapPair: [j, j + 1],
            done,
            labels: { [j]: 'j', [j + 1]: 'j+1' },
            narration: `Swapped indices ${j} and ${j + 1} → [${arr.join(', ')}].`,
            codeTag: 'swap',
            comparisons,
            writes,
          })
        );
      }
    }
    done.push(n - 1 - i);
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        done,
        narration: `Pass ${i + 1} complete: element ${arr[n - 1 - i]} is locked at index ${n - 1 - i}.`,
        codeTag: 'pass-done',
        comparisons,
        writes,
      })
    );
    if (!swapped) {
      for (let k = 0; k < n - 1 - i; k++) {
        if (!done.includes(k)) done.push(k);
      }
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          done,
          narration: `No swaps in pass ${i + 1} — array is already sorted! Early exit.`,
          codeTag: 'done',
          comparisons,
          writes,
        })
      );
      return frames;
    }
  }

  const allDone = Array.from({ length: n }, (_, k) => k);
  pushFrame(
    frames,
    makeArrayFrame(arr, {
      done: allDone,
      narration: `Bubble Sort complete! Sorted array: [${arr.join(', ')}].`,
      codeTag: 'done',
      comparisons,
      writes,
    })
  );
  return frames;
}

export function generateSelectionSort(inputArr: number[]): StepFrame[] {
  const arr = [...inputArr];
  const n = arr.length;
  const frames: StepFrame[] = [];
  const done: number[] = [];
  let comparisons = 0;
  let writes = 0;

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      narration: `Initialize Selection Sort on [${arr.join(', ')}].`,
      codeTag: 'init',
      comparisons,
      writes,
    })
  );

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        pivotOrTarget: [minIdx],
        done,
        labels: { [i]: 'i', [minIdx]: 'min' },
        narration: `Start pass ${i + 1}: assume minimum is at index ${i} (${arr[i]}).`,
        codeTag: 'outer',
        comparisons,
        writes,
      })
    );

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      const smaller = arr[j] < arr[minIdx];
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          active: [j],
          pivotOrTarget: [minIdx],
          done,
          labels: { [i]: 'i', [minIdx]: 'min', [j]: 'j' },
          narration: `Compare arr[${j}] (${arr[j]}) with current min arr[${minIdx}] (${arr[minIdx]}).`,
          codeTag: 'compare',
          comparisons,
          writes,
        })
      );
      if (smaller) {
        minIdx = j;
        pushFrame(
          frames,
          makeArrayFrame(arr, {
            pivotOrTarget: [minIdx],
            done,
            labels: { [i]: 'i', [minIdx]: 'new min' },
            narration: `New minimum found at index ${minIdx} (${arr[minIdx]}).`,
            codeTag: 'update-min',
            comparisons,
            writes,
          })
        );
      }
    }

    if (minIdx !== i) {
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          active: [i, minIdx],
          pivotOrTarget: [minIdx],
          done,
          narration: `Ready to swap min arr[${minIdx}] (${arr[minIdx]}) into position ${i} (${arr[i]}).`,
          codeTag: 'swap',
          comparisons,
          writes,
          expectedAction: {
            type: 'swap',
            targets: [i, minIdx],
            prompt: `Swap index ${i} with minimum index ${minIdx} (${arr[minIdx]}).`,
            hint: `Click index ${i} and index ${minIdx} to place the minimum element.`,
          },
        })
      );
      [arr[i], arr[minIdx]] = [arr[i], arr[minIdx]];
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      writes += 2;
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          swapOrReject: [i, minIdx],
          swapPair: [i, minIdx],
          done,
          narration: `Swapped index ${i} and ${minIdx} → ${arr[i]} placed at index ${i}.`,
          codeTag: 'swap',
          comparisons,
          writes,
        })
      );
    }
    done.push(i);
  }

  const allDone = Array.from({ length: n }, (_, k) => k);
  pushFrame(
    frames,
    makeArrayFrame(arr, {
      done: allDone,
      narration: `Selection Sort complete! Sorted array: [${arr.join(', ')}].`,
      codeTag: 'done',
      comparisons,
      writes,
    })
  );
  return frames;
}

export function generateInsertionSort(inputArr: number[]): StepFrame[] {
  const arr = [...inputArr];
  const n = arr.length;
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      done: [0],
      narration: `Initialize Insertion Sort: index 0 (${arr[0]}) forms the initial sorted prefix.`,
      codeTag: 'init',
      comparisons,
      writes,
    })
  );

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    const done = Array.from({ length: i }, (_, k) => k);
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        pivotOrTarget: [i],
        done,
        labels: { [i]: `key=${key}` },
        narration: `Pick key = arr[${i}] (${key}) to insert into the sorted prefix [0..${i - 1}].`,
        codeTag: 'pick-key',
        comparisons,
        writes,
      })
    );

    let j = i - 1;
    while (j >= 0) {
      comparisons++;
      const shouldShift = arr[j] > key;
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          active: [j],
          pivotOrTarget: [j + 1],
          done: done.filter((d) => d !== j),
          labels: { [j]: 'j', [j + 1]: 'slot' },
          narration: `Compare arr[${j}] (${arr[j]}) with key (${key}): ${
            shouldShift ? `${arr[j]} > ${key}, shift right.` : `${arr[j]} ≤ ${key}, stop shifting.`
          }`,
          codeTag: 'compare',
          comparisons,
          writes,
          expectedAction: shouldShift
            ? {
                type: 'swap',
                targets: [j, j + 1],
                prompt: `Shift ${arr[j]} past key (${key}) by swapping indices ${j} and ${j + 1}.`,
                hint: `Click indices ${j} and ${j + 1} to move key left.`,
              }
            : undefined,
        })
      );
      if (!shouldShift) break;
      arr[j + 1] = arr[j];
      arr[j] = key;
      writes++;
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          swapOrReject: [j, j + 1],
          swapPair: [j, j + 1],
          pivotOrTarget: [j],
          labels: { [j]: `key=${key}` },
          narration: `Shifted ${arr[j + 1]} right to index ${j + 1}; key=${key} now at index ${j}.`,
          codeTag: 'shift',
          comparisons,
          writes,
        })
      );
      j--;
    }

    arr[j + 1] = key;
    const prefixDone = Array.from({ length: i + 1 }, (_, k) => k);
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        done: prefixDone,
        narration: `Inserted ${key} at index ${j + 1}. Sorted prefix is now [0..${i}].`,
        codeTag: 'insert',
        comparisons,
        writes,
      })
    );
  }

  const allDone = Array.from({ length: n }, (_, k) => k);
  pushFrame(
    frames,
    makeArrayFrame(arr, {
      done: allDone,
      narration: `Insertion Sort complete! Sorted array: [${arr.join(', ')}].`,
      codeTag: 'done',
      comparisons,
      writes,
    })
  );
  return frames;
}
