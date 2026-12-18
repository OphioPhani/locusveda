import { StepFrame } from '../../types/algorithm';
import { makeArrayFrame, pushFrame } from '../helpers';

function eliminatedOutside(n: number, lo: number, hi: number): number[] {
  const res: number[] = [];
  for (let i = 0; i < n; i++) {
    if (i < lo || i > hi) res.push(i);
  }
  return res;
}

export function generateLinearSearch(inputArr: number[], target: number): StepFrame[] {
  const arr = [...inputArr];
  const n = arr.length;
  const frames: StepFrame[] = [];
  const rejected: number[] = [];
  let comparisons = 0;

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      target,
      narration: `Linear Search for target = ${target} across ${n} elements.`,
      codeTag: 'init',
      comparisons,
      writes: 0,
    })
  );

  for (let i = 0; i < n; i++) {
    comparisons++;
    const match = arr[i] === target;
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        target,
        active: [i],
        swapOrReject: [...rejected],
        eliminated: [...rejected],
        labels: { [i]: `i=${i}` },
        narration: `Check index ${i}: arr[${i}] = ${arr[i]} ${match ? `== ${target} (MATCH!)` : `!= ${target}`}.`,
        codeTag: 'check',
        comparisons,
        writes: 0,
        expectedAction: {
          type: 'pick-index',
          targets: [i],
          prompt: `Click the next index Linear Search inspects.`,
          hint: `Linear Search checks sequentially from left to right: index ${i}.`,
        },
      })
    );
    if (match) {
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          target,
          done: [i],
          eliminated: [...rejected],
          labels: { [i]: 'FOUND' },
          narration: `Found target ${target} at index ${i} after ${comparisons} comparisons!`,
          codeTag: 'found',
          comparisons,
          writes: 0,
        })
      );
      return frames;
    }
    rejected.push(i);
  }

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      target,
      swapOrReject: rejected,
      eliminated: rejected,
      narration: `Target ${target} not found in array after ${comparisons} comparisons.`,
      codeTag: 'not-found',
      comparisons,
      writes: 0,
    })
  );
  return frames;
}

export function generateBinarySearch(inputArr: number[], target: number): StepFrame[] {
  const arr = [...inputArr].sort((a, b) => a - b);
  const n = arr.length;
  const frames: StepFrame[] = [];
  let lo = 0;
  let hi = n - 1;
  let comparisons = 0;

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      target,
      range: [lo, hi],
      labels: { [lo]: 'L', [hi]: 'R' },
      narration: `Binary Search for ${target} on sorted range [0..${n - 1}].`,
      codeTag: 'init',
      comparisons,
      writes: 0,
    })
  );

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    comparisons++;
    const eliminated = eliminatedOutside(n, lo, hi);
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        target,
        range: [lo, hi],
        eliminated,
        active: [lo, hi],
        pivotOrTarget: [mid],
        labels: { [lo]: 'L', [mid]: 'mid', [hi]: 'R' },
        narration: `Range [${lo}..${hi}] → mid = ${mid} (arr[${mid}] = ${arr[mid]}). Compare with target ${target}.`,
        codeTag: 'mid',
        comparisons,
        writes: 0,
        expectedAction: {
          type: 'pick-index',
          targets: [mid],
          prompt: `Click the midpoint index for range [${lo}..${hi}].`,
          hint: `mid = floor((${lo} + ${hi}) / 2) = ${mid}.`,
        },
      })
    );

    if (arr[mid] === target) {
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          target,
          done: [mid],
          eliminated,
          labels: { [mid]: 'FOUND' },
          narration: `arr[${mid}] == ${target}! Target found at index ${mid}.`,
          codeTag: 'found',
          comparisons,
          writes: 0,
        })
      );
      return frames;
    } else if (arr[mid] < target) {
      lo = mid + 1;
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          target,
          range: [lo, hi],
          eliminated: eliminatedOutside(n, lo, hi),
          swapOrReject: Array.from({ length: mid + 1 }, (_, k) => k),
          narration: `${arr[mid]} < ${target}: discard left half [0..${mid}], search [${lo}..${hi}].`,
          codeTag: 'go-right',
          comparisons,
          writes: 0,
        })
      );
    } else {
      hi = mid - 1;
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          target,
          range: [lo, hi],
          eliminated: eliminatedOutside(n, lo, hi),
          swapOrReject: Array.from({ length: n - mid }, (_, k) => mid + k),
          narration: `${arr[mid]} > ${target}: discard right half [${mid}..${n - 1}], search [${lo}..${hi}].`,
          codeTag: 'go-left',
          comparisons,
          writes: 0,
        })
      );
    }
  }

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      target,
      eliminated: Array.from({ length: n }, (_, k) => k),
      narration: `Search range empty (L > R). Target ${target} not found.`,
      codeTag: 'not-found',
      comparisons,
      writes: 0,
    })
  );
  return frames;
}

export function generateJumpSearch(inputArr: number[], target: number): StepFrame[] {
  const arr = [...inputArr].sort((a, b) => a - b);
  const n = arr.length;
  const step = Math.max(1, Math.floor(Math.sqrt(n)));
  const frames: StepFrame[] = [];
  let prev = 0;
  let curr = step;
  let comparisons = 0;

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      target,
      narration: `Jump Search for ${target} with block jump size √${n} ≈ ${step}.`,
      codeTag: 'init',
      comparisons,
      writes: 0,
    })
  );

  while (prev < n && arr[Math.min(curr, n) - 1] < target) {
    const probe = Math.min(curr, n) - 1;
    comparisons++;
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        target,
        pivotOrTarget: [probe],
        eliminated: Array.from({ length: prev }, (_, k) => k),
        labels: { [prev]: 'prev', [probe]: 'jump' },
        narration: `Jump block [${prev}..${probe}]: arr[${probe}] = ${arr[probe]} < ${target}, advance block.`,
        codeTag: 'jump',
        comparisons,
        writes: 0,
        expectedAction: {
          type: 'pick-index',
          targets: [probe],
          prompt: `Click the block boundary index inspected in this jump.`,
          hint: `Jump checks the end of block [${prev}..${probe}], index ${probe}.`,
        },
      })
    );
    prev = curr;
    curr += step;
    if (prev >= n) {
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          target,
          eliminated: Array.from({ length: n }, (_, k) => k),
          narration: `Jumped past array end. Target ${target} not found.`,
          codeTag: 'not-found',
          comparisons,
          writes: 0,
        })
      );
      return frames;
    }
  }

  const blockEnd = Math.min(curr, n) - 1;
  pushFrame(
    frames,
    makeArrayFrame(arr, {
      target,
      range: [prev, blockEnd],
      eliminated: eliminatedOutside(n, prev, blockEnd),
      narration: `Target lies in block [${prev}..${blockEnd}]. Perform linear scan inside block.`,
      codeTag: 'linear-phase',
      comparisons,
      writes: 0,
    })
  );

  for (let i = prev; i <= blockEnd; i++) {
    comparisons++;
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        target,
        range: [prev, blockEnd],
        eliminated: eliminatedOutside(n, prev, blockEnd),
        active: [i],
        labels: { [i]: 'scan' },
        narration: `Linear scan index ${i}: arr[${i}] = ${arr[i]}.`,
        codeTag: 'linear-phase',
        comparisons,
        writes: 0,
        expectedAction: {
          type: 'pick-index',
          targets: [i],
          prompt: `Click the next index scanned in block [${prev}..${blockEnd}].`,
          hint: `Scan sequentially from ${prev} → click index ${i}.`,
        },
      })
    );
    if (arr[i] === target) {
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          target,
          done: [i],
          eliminated: eliminatedOutside(n, prev, blockEnd),
          labels: { [i]: 'FOUND' },
          narration: `Found ${target} at index ${i}!`,
          codeTag: 'found',
          comparisons,
          writes: 0,
        })
      );
      return frames;
    }
    if (arr[i] > target) break;
  }

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      target,
      eliminated: Array.from({ length: n }, (_, k) => k),
      narration: `Target ${target} not found in block [${prev}..${blockEnd}].`,
      codeTag: 'not-found',
      comparisons,
      writes: 0,
    })
  );
  return frames;
}

export function generateInterpolationSearch(inputArr: number[], target: number): StepFrame[] {
  const arr = [...inputArr].sort((a, b) => a - b);
  const n = arr.length;
  const frames: StepFrame[] = [];
  let lo = 0;
  let hi = n - 1;
  let comparisons = 0;

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      target,
      range: [lo, hi],
      narration: `Interpolation Search for ${target}: estimates probe position proportionally to value range.`,
      codeTag: 'init',
      comparisons,
      writes: 0,
    })
  );

  while (lo <= hi && target >= arr[lo] && target <= arr[hi]) {
    if (lo === hi) {
      comparisons++;
      if (arr[lo] === target) {
        pushFrame(
          frames,
          makeArrayFrame(arr, {
            target,
            done: [lo],
            eliminated: eliminatedOutside(n, lo, hi),
            labels: { [lo]: 'FOUND' },
            narration: `Single element arr[${lo}] == ${target} (FOUND!).`,
            codeTag: 'found',
            comparisons,
            writes: 0,
          })
        );
        return frames;
      }
      break;
    }

    const denom = arr[hi] - arr[lo];
    const pos = denom === 0 ? lo : lo + Math.floor(((target - arr[lo]) * (hi - lo)) / denom);
    const safePos = Math.max(lo, Math.min(hi, pos));
    comparisons++;

    pushFrame(
      frames,
      makeArrayFrame(arr, {
        target,
        range: [lo, hi],
        eliminated: eliminatedOutside(n, lo, hi),
        active: [lo, hi],
        pivotOrTarget: [safePos],
        labels: { [lo]: 'L', [safePos]: 'pos', [hi]: 'R' },
        narration: `Interpolated pos = ${safePos} (arr[${safePos}] = ${arr[safePos]}) inside [${lo}..${hi}].`,
        codeTag: 'probe',
        comparisons,
        writes: 0,
        expectedAction: {
          type: 'pick-index',
          targets: [safePos],
          prompt: `Click the interpolated probe index (${safePos}) in [${lo}..${hi}].`,
          hint: `Formula estimates index ${safePos} based on (${target} - ${arr[lo]}) / (${arr[hi]} - ${arr[lo]}).`,
        },
      })
    );

    if (arr[safePos] === target) {
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          target,
          done: [safePos],
          eliminated: eliminatedOutside(n, lo, hi),
          labels: { [safePos]: 'FOUND' },
          narration: `Found ${target} at interpolated index ${safePos}!`,
          codeTag: 'found',
          comparisons,
          writes: 0,
        })
      );
      return frames;
    }
    if (arr[safePos] < target) lo = safePos + 1;
    else hi = safePos - 1;
  }

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      target,
      eliminated: Array.from({ length: n }, (_, k) => k),
      narration: `Target ${target} is outside remaining range. Not found.`,
      codeTag: 'not-found',
      comparisons,
      writes: 0,
    })
  );
  return frames;
}

export function generateExponentialSearch(inputArr: number[], target: number): StepFrame[] {
  const arr = [...inputArr].sort((a, b) => a - b);
  const n = arr.length;
  const frames: StepFrame[] = [];
  let comparisons = 0;

  comparisons++;
  pushFrame(
    frames,
    makeArrayFrame(arr, {
      target,
      active: [0],
      labels: { 0: 'check 0' },
      narration: `Exponential Search: check arr[0] = ${arr[0]} against target ${target}.`,
      codeTag: 'init',
      comparisons,
      writes: 0,
    })
  );
  if (arr[0] === target) {
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        target,
        done: [0],
        labels: { 0: 'FOUND' },
        narration: `Found ${target} at index 0!`,
        codeTag: 'found',
        comparisons,
        writes: 0,
      })
    );
    return frames;
  }

  let bound = 1;
  while (bound < n && arr[bound] <= target) {
    comparisons++;
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        target,
        pivotOrTarget: [bound],
        labels: { [bound]: `2^k=${bound}` },
        narration: `Exponential jump: arr[${bound}] = ${arr[bound]} ≤ ${target}, double bound → ${bound * 2}.`,
        codeTag: 'double',
        comparisons,
        writes: 0,
        expectedAction: {
          type: 'pick-index',
          targets: [bound],
          prompt: `Click the exponential bound index inspected next.`,
          hint: `Doubling indices: 1, 2, 4, ... → click index ${bound}.`,
        },
      })
    );
    bound *= 2;
  }

  let lo = Math.floor(bound / 2);
  let hi = Math.min(bound, n - 1);
  pushFrame(
    frames,
    makeArrayFrame(arr, {
      target,
      range: [lo, hi],
      eliminated: eliminatedOutside(n, lo, hi),
      narration: `Bracketed range [${lo}..${hi}]. Run Binary Search inside this range.`,
      codeTag: 'binary',
      comparisons,
      writes: 0,
    })
  );

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    comparisons++;
    pushFrame(
      frames,
      makeArrayFrame(arr, {
        target,
        range: [lo, hi],
        eliminated: eliminatedOutside(n, lo, hi),
        pivotOrTarget: [mid],
        labels: { [lo]: 'L', [mid]: 'mid', [hi]: 'R' },
        narration: `Binary phase on [${lo}..${hi}]: mid = ${mid} (arr[${mid}] = ${arr[mid]}).`,
        codeTag: 'binary',
        comparisons,
        writes: 0,
        expectedAction: {
          type: 'pick-index',
          targets: [mid],
          prompt: `Click the Binary Search midpoint in [${lo}..${hi}].`,
          hint: `mid = floor((${lo} + ${hi}) / 2) = ${mid}.`,
        },
      })
    );
    if (arr[mid] === target) {
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          target,
          done: [mid],
          eliminated: eliminatedOutside(n, lo, hi),
          labels: { [mid]: 'FOUND' },
          narration: `Found ${target} at index ${mid}!`,
          codeTag: 'found',
          comparisons,
          writes: 0,
        })
      );
      return frames;
    }
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      target,
      eliminated: Array.from({ length: n }, (_, k) => k),
      narration: `Target ${target} not found.`,
      codeTag: 'not-found',
      comparisons,
      writes: 0,
    })
  );
  return frames;
}

export function generateTernarySearch(inputArr: number[], target: number): StepFrame[] {
  const arr = [...inputArr].sort((a, b) => a - b);
  const n = arr.length;
  const frames: StepFrame[] = [];
  let lo = 0;
  let hi = n - 1;
  let comparisons = 0;

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      target,
      range: [lo, hi],
      narration: `Ternary Search for ${target} splits range into thirds using mid1 and mid2.`,
      codeTag: 'init',
      comparisons,
      writes: 0,
    })
  );

  while (lo <= hi) {
    const third = Math.floor((hi - lo) / 3);
    const mid1 = lo + third;
    const mid2 = hi - third;
    const eliminated = eliminatedOutside(n, lo, hi);
    comparisons += 2;

    pushFrame(
      frames,
      makeArrayFrame(arr, {
        target,
        range: [lo, hi],
        eliminated,
        pivotOrTarget: [mid1, mid2],
        active: [lo, hi],
        labels: { [mid1]: 'm1', [mid2]: 'm2' },
        narration: `Range [${lo}..${hi}] → mid1 = ${mid1} (${arr[mid1]}), mid2 = ${mid2} (${arr[mid2]}).`,
        codeTag: 'mids',
        comparisons,
        writes: 0,
        expectedAction: {
          type: 'pick-index',
          targets: [mid1, mid2],
          prompt: `Click either trisection point (mid1=${mid1} or mid2=${mid2}) in [${lo}..${hi}].`,
          hint: `mid1 = ${lo} + floor((${hi}-${lo})/3) = ${mid1}, mid2 = ${mid2}.`,
        },
      })
    );

    if (arr[mid1] === target) {
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          target,
          done: [mid1],
          eliminated,
          labels: { [mid1]: 'FOUND' },
          narration: `Found ${target} at mid1 = ${mid1}!`,
          codeTag: 'found',
          comparisons,
          writes: 0,
        })
      );
      return frames;
    }
    if (arr[mid2] === target) {
      pushFrame(
        frames,
        makeArrayFrame(arr, {
          target,
          done: [mid2],
          eliminated,
          labels: { [mid2]: 'FOUND' },
          narration: `Found ${target} at mid2 = ${mid2}!`,
          codeTag: 'found',
          comparisons,
          writes: 0,
        })
      );
      return frames;
    }

    if (target < arr[mid1]) {
      hi = mid1 - 1;
    } else if (target > arr[mid2]) {
      lo = mid2 + 1;
    } else {
      lo = mid1 + 1;
      hi = mid2 - 1;
    }
  }

  pushFrame(
    frames,
    makeArrayFrame(arr, {
      target,
      eliminated: Array.from({ length: n }, (_, k) => k),
      narration: `Target ${target} not found.`,
      codeTag: 'not-found',
      comparisons,
      writes: 0,
    })
  );
  return frames;
}
