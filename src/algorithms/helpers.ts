import { ArrayVisualState, ExpectedAction, StepFrame } from '../types/algorithm';

export const MAX_FRAMES = 450;

export function pushFrame(frames: StepFrame[], frame: StepFrame) {
  if (frames.length < MAX_FRAMES) {
    frames.push(frame);
  }
}

export function makeArrayFrame(
  values: number[],
  opts: {
    active?: number[];
    pivotOrTarget?: number[];
    swapOrReject?: number[];
    done?: number[];
    narration: string;
    codeTag: string;
    comparisons: number;
    writes: number;
    auxSpace?: string;
    target?: number;
    range?: [number, number];
    eliminated?: number[];
    labels?: Record<number, string>;
    swapPair?: [number, number];
    expectedAction?: ExpectedAction;
  }
): StepFrame {
  const state: ArrayVisualState = {
    kind: 'array',
    values: [...values],
    target: opts.target,
    range: opts.range,
    eliminated: opts.eliminated ? [...opts.eliminated] : undefined,
    labels: opts.labels ? { ...opts.labels } : undefined,
    swapPair: opts.swapPair,
  };
  return {
    state,
    activeIndices: opts.active ?? [],
    pivotOrTargetIndices: opts.pivotOrTarget ?? [],
    swapOrRejectIndices: opts.swapOrReject ?? [],
    doneIndices: opts.done ?? [],
    narration: opts.narration,
    codeTag: opts.codeTag,
    metrics: {
      comparisons: opts.comparisons,
      writes: opts.writes,
      auxSpace: opts.auxSpace ?? 'O(1)',
    },
    expectedAction: opts.expectedAction,
  };
}

export function generatePresetArray(
  preset: 'random' | 'nearly-sorted' | 'reversed' | 'few-unique',
  size = 9,
  sortedRequired = false
): number[] {
  const n = Math.max(5, Math.min(16, size));
  let arr: number[] = [];
  if (preset === 'random') {
    arr = Array.from({ length: n }, () => Math.floor(Math.random() * 88) + 8);
  } else if (preset === 'nearly-sorted') {
    arr = Array.from({ length: n }, (_, i) => (i + 1) * 9 + Math.floor(Math.random() * 4));
    if (n >= 4) {
      [arr[1], arr[2]] = [arr[2], arr[1]];
      [arr[n - 2], arr[n - 3]] = [arr[n - 3], arr[n - 2]];
    }
  } else if (preset === 'reversed') {
    arr = Array.from({ length: n }, (_, i) => (n - i) * 9 + 5);
  } else {
    const pool = [12, 28, 45, 67, 84];
    arr = Array.from({ length: n }, () => pool[Math.floor(Math.random() * pool.length)]);
  }
  if (sortedRequired) {
    arr.sort((a, b) => a - b);
  }
  return arr;
}
