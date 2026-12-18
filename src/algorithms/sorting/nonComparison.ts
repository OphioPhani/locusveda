import { BucketVisualState, StepFrame } from '../../types/algorithm';
import { pushFrame } from '../helpers';

function makeBucketFrame(
  state: BucketVisualState,
  opts: {
    active?: (number | string)[];
    pivotOrTarget?: (number | string)[];
    swapOrReject?: (number | string)[];
    done?: (number | string)[];
    narration: string;
    codeTag: string;
    comparisons: number;
    writes: number;
    auxSpace: string;
    expectedAction?: StepFrame['expectedAction'];
  }
): StepFrame {
  return {
    state: {
      kind: 'buckets',
      input: [...state.input],
      buckets: state.buckets.map((b) => ({ label: b.label, items: b.items.map((x) => ({ ...x })) })),
      output: state.output ? [...state.output] : undefined,
      activeBucket: state.activeBucket,
      hashFormula: state.hashFormula,
    },
    activeIndices: opts.active ?? [],
    pivotOrTargetIndices: opts.pivotOrTarget ?? [],
    swapOrRejectIndices: opts.swapOrReject ?? [],
    doneIndices: opts.done ?? [],
    narration: opts.narration,
    codeTag: opts.codeTag,
    metrics: {
      comparisons: opts.comparisons,
      writes: opts.writes,
      auxSpace: opts.auxSpace,
    },
    expectedAction: opts.expectedAction,
  };
}

export function generateCountingSort(inputArr: number[]): StepFrame[] {
  const arr = inputArr.map((x) => Math.max(0, Math.min(12, Math.round(x) % 13)));
  const maxVal = Math.max(...arr, 1);
  const frames: StepFrame[] = [];
  const buckets = Array.from({ length: maxVal + 1 }, (_, i) => ({
    label: `Key ${i}`,
    items: [] as { value: number | string; key?: string }[],
  }));
  let writes = 0;

  pushFrame(
    frames,
    makeBucketFrame(
      { kind: 'buckets', input: arr, buckets, hashFormula: 'count[val]++ (keys clamped 0..12)' },
      {
        narration: `Initialize Counting Sort with ${maxVal + 1} frequency buckets [0..${maxVal}] for [${arr.join(', ')}].`,
        codeTag: 'init',
        comparisons: 0,
        writes,
        auxSpace: `O(${maxVal + 1})`,
      }
    )
  );

  for (let i = 0; i < arr.length; i++) {
    const val = arr[i];
    pushFrame(
      frames,
      makeBucketFrame(
        { kind: 'buckets', input: arr, buckets, activeBucket: val, hashFormula: 'count[val]++' },
        {
          active: [i],
          pivotOrTarget: [`b-${val}`],
          narration: `Read input[${i}] = ${val} → place into Bucket ${val}.`,
          codeTag: 'count',
          comparisons: 0,
          writes,
          auxSpace: `O(${maxVal + 1})`,
          expectedAction: {
            type: 'pick-bucket',
            targets: [val],
            prompt: `Click the bucket where value ${val} (from input[${i}]) belongs.`,
            hint: `Counting Sort places value ${val} directly into Bucket ${val}.`,
          },
        }
      )
    );
    buckets[val].items.push({ value: val, key: `#${i}` });
    writes++;
  }

  const output: number[] = [];
  for (let b = 0; b < buckets.length; b++) {
    for (const item of buckets[b].items) {
      output.push(Number(item.value));
      writes++;
      pushFrame(
        frames,
        makeBucketFrame(
          { kind: 'buckets', input: arr, buckets, output, activeBucket: b, hashFormula: 'Emit buckets 0..k' },
          {
            done: [`b-${b}`],
            narration: `Emit ${item.value} from Bucket ${b} → output[${output.length - 1}].`,
            codeTag: 'emit',
            comparisons: 0,
            writes,
            auxSpace: `O(${maxVal + 1})`,
          }
        )
      );
    }
  }

  pushFrame(
    frames,
    makeBucketFrame(
      { kind: 'buckets', input: arr, buckets, output, hashFormula: 'Sorted!' },
      {
        done: buckets.map((_, i) => `b-${i}`),
        narration: `Counting Sort complete! Sorted output: [${output.join(', ')}].`,
        codeTag: 'done',
        comparisons: 0,
        writes,
        auxSpace: `O(${maxVal + 1})`,
      }
    )
  );
  return frames;
}

export function generateRadixSort(inputArr: number[]): StepFrame[] {
  let arr = inputArr.map((x) => Math.max(0, Math.abs(Math.round(x))));
  const maxVal = Math.max(...arr, 1);
  const frames: StepFrame[] = [];
  let writes = 0;

  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    const passName = exp === 1 ? '1s' : exp === 10 ? '10s' : `${exp}s`;
    const buckets = Array.from({ length: 10 }, (_, d) => ({
      label: `Digit ${d}`,
      items: [] as { value: number | string; key?: string }[],
    }));

    pushFrame(
      frames,
      makeBucketFrame(
        { kind: 'buckets', input: arr, buckets, hashFormula: `digit = floor(x / ${exp}) % 10` },
        {
          narration: `Pass (${passName} place): distribute elements by digit at exp = ${exp}.`,
          codeTag: 'pass',
          comparisons: 0,
          writes,
          auxSpace: 'O(n + 10)',
        }
      )
    );

    for (let i = 0; i < arr.length; i++) {
      const digit = Math.floor(arr[i] / exp) % 10;
      pushFrame(
        frames,
        makeBucketFrame(
          { kind: 'buckets', input: arr, buckets, activeBucket: digit, hashFormula: `floor(${arr[i]} / ${exp}) % 10 = ${digit}` },
          {
            active: [i],
            pivotOrTarget: [`b-${digit}`],
            narration: `Element ${arr[i]} has ${passName} digit ${digit} → place in Digit ${digit} lane.`,
            codeTag: 'distribute',
            comparisons: 0,
            writes,
            auxSpace: 'O(n + 10)',
            expectedAction: {
              type: 'pick-bucket',
              targets: [digit],
              prompt: `Which digit bucket (0-9) receives ${arr[i]} during the ${passName}-place pass?`,
              hint: `The ${passName} digit of ${arr[i]} is ${digit}.`,
            },
          }
        )
      );
      buckets[digit].items.push({ value: arr[i], key: `d=${digit}` });
      writes++;
    }

    const nextArr: number[] = [];
    for (let d = 0; d < 10; d++) {
      for (const item of buckets[d].items) {
        nextArr.push(Number(item.value));
        writes++;
      }
    }
    arr = nextArr;
    pushFrame(
      frames,
      makeBucketFrame(
        { kind: 'buckets', input: arr, buckets, output: arr, hashFormula: `Collected ${passName} pass` },
        {
          done: buckets.map((_, d) => `b-${d}`),
          narration: `Collected buckets 0..9 after ${passName} pass → [${arr.join(', ')}].`,
          codeTag: 'collect',
          comparisons: 0,
          writes,
          auxSpace: 'O(n + 10)',
        }
      )
    );
  }

  const finalBuckets = Array.from({ length: 10 }, (_, d) => ({ label: `Digit ${d}`, items: [] }));
  pushFrame(
    frames,
    makeBucketFrame(
      { kind: 'buckets', input: arr, buckets: finalBuckets, output: arr, hashFormula: 'Radix Sort Complete' },
      {
        done: finalBuckets.map((_, d) => `b-${d}`),
        narration: `Radix Sort complete! Sorted array: [${arr.join(', ')}].`,
        codeTag: 'done',
        comparisons: 0,
        writes,
        auxSpace: 'O(n + 10)',
      }
    )
  );
  return frames;
}

export function generateBucketSort(inputArr: number[]): StepFrame[] {
  const arr = [...inputArr];
  const maxVal = Math.max(...arr, 1);
  const minVal = Math.min(...arr, 0);
  const span = Math.max(1, maxVal - minVal + 1);
  const k = 5;
  const buckets = Array.from({ length: k }, (_, b) => {
    const lo = Math.floor(minVal + (b * span) / k);
    const hi = Math.floor(minVal + ((b + 1) * span) / k) - (b === k - 1 ? 0 : 1);
    return { label: `${lo}–${hi}`, items: [] as { value: number | string; key?: string }[] };
  });

  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;

  pushFrame(
    frames,
    makeBucketFrame(
      { kind: 'buckets', input: arr, buckets, hashFormula: `bucket = floor((x - min) / span * ${k})` },
      {
        narration: `Initialize Bucket Sort with ${k} range buckets across [${minVal}..${maxVal}].`,
        codeTag: 'init',
        comparisons,
        writes,
        auxSpace: 'O(n + k)',
      }
    )
  );

  for (let i = 0; i < arr.length; i++) {
    const bIdx = Math.min(k - 1, Math.floor(((arr[i] - minVal) / span) * k));
    pushFrame(
      frames,
      makeBucketFrame(
        { kind: 'buckets', input: arr, buckets, activeBucket: bIdx, hashFormula: `${arr[i]} → Bucket ${bIdx} (${buckets[bIdx].label})` },
        {
          active: [i],
          pivotOrTarget: [`b-${bIdx}`],
          narration: `Scatter ${arr[i]} into Bucket ${bIdx} (${buckets[bIdx].label}).`,
          codeTag: 'scatter',
          comparisons,
          writes,
          auxSpace: 'O(n + k)',
          expectedAction: {
            type: 'pick-bucket',
            targets: [bIdx],
            prompt: `Select the range bucket for value ${arr[i]}.`,
            hint: `${arr[i]} falls in range ${buckets[bIdx].label} (Bucket ${bIdx}).`,
          },
        }
      )
    );
    buckets[bIdx].items.push({ value: arr[i] });
    writes++;
  }

  const output: number[] = [];
  for (let b = 0; b < k; b++) {
    const nums = buckets[b].items.map((x) => Number(x.value));
    comparisons += Math.max(0, nums.length - 1);
    nums.sort((a, bVal) => a - bVal);
    buckets[b].items = nums.map((v) => ({ value: v }));
    output.push(...nums);
    writes += nums.length;
    pushFrame(
      frames,
      makeBucketFrame(
        { kind: 'buckets', input: arr, buckets, output, activeBucket: b, hashFormula: `Sorted Bucket ${b}` },
        {
          done: [`b-${b}`],
          narration: `Sort Bucket ${b} (${buckets[b].label}) → [${nums.join(', ')}] and concatenate to output.`,
          codeTag: 'sort-bucket',
          comparisons,
          writes,
          auxSpace: 'O(n + k)',
        }
      )
    );
  }

  pushFrame(
    frames,
    makeBucketFrame(
      { kind: 'buckets', input: arr, buckets, output, hashFormula: 'Bucket Sort Complete' },
      {
        done: buckets.map((_, b) => `b-${b}`),
        narration: `Bucket Sort complete! Sorted output: [${output.join(', ')}].`,
        codeTag: 'done',
        comparisons,
        writes,
        auxSpace: 'O(n + k)',
      }
    )
  );
  return frames;
}
