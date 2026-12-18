import { BucketVisualState, StepFrame } from '../../types/algorithm';
import { pushFrame } from '../helpers';

export type HashStrategy = 'chaining' | 'linear' | 'quadratic' | 'double';

export function generateHashTable(inputArr: number[], strategy: HashStrategy): StepFrame[] {
  const keys = inputArr.slice(0, 10);
  const size = 7;
  const frames: StepFrame[] = [];
  const buckets: { label: string; items: { value: number | string; key?: string }[] }[] = Array.from(
    { length: size },
    (_, i) => ({ label: `Slot ${i}`, items: [] })
  );
  let comparisons = 0;
  let writes = 0;

  const formulaDesc =
    strategy === 'chaining'
      ? `h(k) = k mod ${size} (Separate Chaining)`
      : strategy === 'linear'
        ? `h(k, i) = (k mod ${size} + i) mod ${size}`
        : strategy === 'quadratic'
          ? `h(k, i) = (k mod ${size} + i²) mod ${size}`
          : `h1 = k % ${size}, h2 = 5 - (k % 5)`;

  const snap = (
    activeBucket: number | undefined,
    opts: {
      active?: (number | string)[];
      pivotOrTarget?: (number | string)[];
      swapOrReject?: (number | string)[];
      done?: (number | string)[];
      narration: string;
      codeTag: string;
      expectedAction?: StepFrame['expectedAction'];
    }
  ) => {
    const state: BucketVisualState = {
      kind: 'buckets',
      input: [...keys],
      buckets: buckets.map((b) => ({ label: b.label, items: b.items.map((x) => ({ ...x })) })),
      activeBucket,
      hashFormula: formulaDesc,
    };
    pushFrame(frames, {
      state,
      activeIndices: opts.active ?? [],
      pivotOrTargetIndices: opts.pivotOrTarget ?? [],
      swapOrRejectIndices: opts.swapOrReject ?? [],
      doneIndices: opts.done ?? [],
      narration: opts.narration,
      codeTag: opts.codeTag,
      metrics: { comparisons, writes, auxSpace: `O(${size})` },
      expectedAction: opts.expectedAction,
    });
  };

  snap(undefined, {
    narration: `Initialize Hash Table (m = ${size}) using ${formulaDesc}.`,
    codeTag: 'init',
  });

  for (let idx = 0; idx < keys.length; idx++) {
    const k = Math.abs(Math.round(keys[idx]));
    const h1 = k % size;

    if (strategy === 'chaining') {
      snap(h1, {
        active: [idx],
        pivotOrTarget: [`b-${h1}`],
        narration: `Insert ${k}: h(${k}) = ${k} mod ${size} = ${h1}. Append to Slot ${h1} chain.`,
        codeTag: 'insert',
        expectedAction: {
          type: 'pick-bucket',
          targets: [h1],
          prompt: `Click the hash slot for key ${k} (m = ${size}).`,
          hint: `${k} mod ${size} = ${h1}.`,
        },
      });
      buckets[h1].items.push({ value: k, key: `h=${h1}` });
      writes++;
      snap(h1, {
        done: [`b-${h1}`],
        narration: `Inserted ${k} into Slot ${h1} (chain length ${buckets[h1].items.length}).`,
        codeTag: 'insert',
      });
    } else {
      const h2 = 5 - (k % 5);
      let placed = false;
      for (let i = 0; i < size; i++) {
        const probe =
          strategy === 'linear'
            ? (h1 + i) % size
            : strategy === 'quadratic'
              ? (h1 + i * i) % size
              : (h1 + i * h2) % size;
        comparisons++;
        const occupied = buckets[probe].items.length > 0;
        if (!occupied) {
          snap(probe, {
            active: [idx],
            pivotOrTarget: [`b-${probe}`],
            narration: `Insert ${k}: probe i=${i} → slot ${probe} is empty! Place ${k} here.`,
            codeTag: 'insert',
            expectedAction: {
              type: 'pick-bucket',
              targets: [probe],
              prompt: `Click the open slot where ${k} lands (h1=${h1}, probe i=${i}).`,
              hint: `Slot ${probe} is the first empty slot along the probe sequence.`,
            },
          });
          buckets[probe].items.push({ value: k, key: `i=${i}` });
          writes++;
          placed = true;
          snap(probe, {
            done: [`b-${probe}`],
            narration: `Placed ${k} at Slot ${probe}.`,
            codeTag: 'insert',
          });
          break;
        } else {
          snap(probe, {
            active: [idx],
            swapOrReject: [`b-${probe}`],
            narration: `Collision for ${k} at Slot ${probe} (occupied by ${buckets[probe].items[0].value}). Increment probe i=${i + 1}.`,
            codeTag: 'collision',
          });
        }
      }
      if (!placed) {
        snap(undefined, {
          swapOrReject: [idx],
          narration: `Table full — could not insert ${k}.`,
          codeTag: 'full',
        });
      }
    }
  }

  snap(undefined, {
    done: buckets.map((_, i) => `b-${i}`),
    narration: `Hash Table construction complete!`,
    codeTag: 'done',
  });

  return frames;
}
