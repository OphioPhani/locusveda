import { StepFrame, TapeVisualState } from '../../types/algorithm';
import { pushFrame } from '../helpers';

function makeTapeFrame(
  state: TapeVisualState,
  opts: {
    active?: (number | string)[];
    pivotOrTarget?: (number | string)[];
    swapOrReject?: (number | string)[];
    done?: (number | string)[];
    narration: string;
    codeTag: string;
    comparisons: number;
    auxSpace: string;
    expectedAction?: StepFrame['expectedAction'];
  }
): StepFrame {
  return {
    state: {
      ...state,
      matches: [...state.matches],
      auxTable: state.auxTable
        ? { ...state.auxTable, headers: [...state.auxTable.headers], values: [...state.auxTable.values] }
        : undefined,
    },
    activeIndices: opts.active ?? [],
    pivotOrTargetIndices: opts.pivotOrTarget ?? [],
    swapOrRejectIndices: opts.swapOrReject ?? [],
    doneIndices: opts.done ?? [],
    narration: opts.narration,
    codeTag: opts.codeTag,
    metrics: { comparisons: opts.comparisons, writes: 0, auxSpace: opts.auxSpace },
    expectedAction: opts.expectedAction,
  };
}

export function generateNaiveStringSearch(textRaw: string, patRaw: string): StepFrame[] {
  const text = (textRaw || 'ABABCABABD').toUpperCase();
  const pattern = (patRaw || 'ABAB').toUpperCase();
  const n = text.length;
  const m = pattern.length;
  const frames: StepFrame[] = [];
  const matches: number[] = [];
  let comparisons = 0;

  pushFrame(
    frames,
    makeTapeFrame(
      { kind: 'tape', text, pattern, offset: 0, matches },
      {
        narration: `Naive Pattern Search for "${pattern}" (len ${m}) in "${text}" (len ${n}).`,
        codeTag: 'init',
        comparisons,
        auxSpace: 'O(1)',
      }
    )
  );

  for (let i = 0; i <= n - m; i++) {
    let j = 0;
    while (j < m) {
      comparisons++;
      const eq = text[i + j] === pattern[j];
      pushFrame(
        frames,
        makeTapeFrame(
          { kind: 'tape', text, pattern, offset: i, compareIndex: j, matches },
          {
            active: eq ? [i + j] : [],
            swapOrReject: eq ? [] : [i + j],
            narration: `Shift ${i}: compare text[${i + j}] ('${text[i + j]}') vs pat[${j}] ('${pattern[j]}') → ${
              eq ? 'match' : 'mismatch, slide +1'
            }.`,
            codeTag: 'compare',
            comparisons,
            auxSpace: 'O(1)',
            expectedAction:
              j === 0
                ? {
                    type: 'confirm-step',
                    targets: [i],
                    prompt: `Does pattern "${pattern}" start matching at text index ${i}? Inspect and advance.`,
                    hint: `Check text[${i}] ('${text[i]}') vs pattern[0] ('${pattern[0]}').`,
                  }
                : undefined,
          }
        )
      );
      if (!eq) break;
      j++;
    }
    if (j === m) {
      matches.push(i);
      pushFrame(
        frames,
        makeTapeFrame(
          { kind: 'tape', text, pattern, offset: i, matches },
          {
            done: Array.from({ length: m }, (_, k) => i + k),
            narration: `Full match found at index ${i}!`,
            codeTag: 'match',
            comparisons,
            auxSpace: 'O(1)',
          }
        )
      );
    }
  }

  pushFrame(
    frames,
    makeTapeFrame(
      { kind: 'tape', text, pattern, offset: Math.max(0, n - m), matches },
      {
        narration: `Naive search complete. Matches at indices: [${matches.join(', ') || 'none'}].`,
        codeTag: 'done',
        comparisons,
        auxSpace: 'O(1)',
      }
    )
  );
  return frames;
}

export function generateKMP(textRaw: string, patRaw: string): StepFrame[] {
  const text = (textRaw || 'ABABDABACDABABCABAB').toUpperCase();
  const pattern = (patRaw || 'ABABCABAB').toUpperCase();
  const n = text.length;
  const m = pattern.length;
  const frames: StepFrame[] = [];
  const matches: number[] = [];
  let comparisons = 0;

  // Build LPS
  const lps = new Array(m).fill(0);
  let len = 0;
  let k = 1;
  while (k < m) {
    if (pattern[k] === pattern[len]) {
      len++;
      lps[k] = len;
      k++;
    } else if (len !== 0) {
      len = lps[len - 1];
    } else {
      lps[k] = 0;
      k++;
    }
  }

  const auxTable = {
    title: 'KMP LPS (Longest Prefix Suffix) Table',
    headers: pattern.split(''),
    values: lps,
  };

  pushFrame(
    frames,
    makeTapeFrame(
      { kind: 'tape', text, pattern, offset: 0, matches, auxTable },
      {
        narration: `Precomputed LPS table for "${pattern}": [${lps.join(', ')}]. Begin linear scan.`,
        codeTag: 'lps',
        comparisons,
        auxSpace: 'O(m)',
      }
    )
  );

  let i = 0;
  let j = 0;
  while (i < n) {
    comparisons++;
    const eq = text[i] === pattern[j];
    const offset = i - j;
    pushFrame(
      frames,
      makeTapeFrame(
        { kind: 'tape', text, pattern, offset, compareIndex: j, matches, auxTable },
        {
          active: eq ? [i] : [],
          swapOrReject: eq ? [] : [i],
          narration: `Compare text[${i}] ('${text[i]}') with pat[${j}] ('${pattern[j]}'): ${
            eq ? 'match → advance i & j' : j > 0 ? `mismatch → jump j = lps[${j - 1}] = ${lps[j - 1]}` : 'mismatch → advance i'
          }.`,
          codeTag: 'search',
          comparisons,
          auxSpace: 'O(m)',
          expectedAction: {
            type: 'confirm-step',
            targets: [i],
            prompt: `Step KMP comparison at text[${i}] vs pattern[${j}].`,
            hint: eq ? `Characters match; both pointers advance.` : `Mismatch uses LPS[${Math.max(0, j - 1)}] to avoid re-scanning.`,
          },
        }
      )
    );
    if (eq) {
      i++;
      j++;
      if (j === m) {
        matches.push(i - j);
        pushFrame(
          frames,
          makeTapeFrame(
            { kind: 'tape', text, pattern, offset: i - j, matches, auxTable },
            {
              done: Array.from({ length: m }, (_, idx) => i - j + idx),
              narration: `Pattern matched at index ${i - j}! Reset j = lps[${j - 1}] = ${lps[j - 1]}.`,
              codeTag: 'match',
              comparisons,
              auxSpace: 'O(m)',
            }
          )
        );
        j = lps[j - 1];
      }
    } else if (j !== 0) {
      j = lps[j - 1];
    } else {
      i++;
    }
  }

  pushFrame(
    frames,
    makeTapeFrame(
      { kind: 'tape', text, pattern, offset: Math.max(0, n - m), matches, auxTable },
      {
        narration: `KMP complete! Matches found at: [${matches.join(', ') || 'none'}].`,
        codeTag: 'done',
        comparisons,
        auxSpace: 'O(m)',
      }
    )
  );
  return frames;
}

export function generateRabinKarp(textRaw: string, patRaw: string): StepFrame[] {
  const text = (textRaw || 'GEEKSFORGEEKS').toUpperCase();
  const pattern = (patRaw || 'GEEK').toUpperCase();
  const n = text.length;
  const m = pattern.length;
  const d = 256;
  const q = 101;
  const frames: StepFrame[] = [];
  const matches: number[] = [];
  let comparisons = 0;

  if (m > n || m === 0) {
    pushFrame(
      frames,
      makeTapeFrame(
        { kind: 'tape', text, pattern, offset: 0, matches },
        {
          narration: `Pattern length (${m}) exceeds text length (${n}) — 0 matches.`,
          codeTag: 'done',
          comparisons,
          auxSpace: 'O(1)',
        }
      )
    );
    return frames;
  }

  let h = 1;
  for (let i = 0; i < m - 1; i++) h = (h * d) % q;

  let pHash = 0;
  let tHash = 0;
  for (let i = 0; i < m; i++) {
    pHash = (d * pHash + pattern.charCodeAt(i)) % q;
    tHash = (d * tHash + text.charCodeAt(i)) % q;
  }

  const aux = (curHash: number) => ({
    title: `Rolling Hash (mod ${q})`,
    headers: ['Pattern Hash', 'Window Hash', 'Status'],
    values: [pHash, curHash, pHash === curHash ? 'HASH HIT' : 'SKIP'],
  });

  pushFrame(
    frames,
    makeTapeFrame(
      { kind: 'tape', text, pattern, offset: 0, matches, auxTable: aux(tHash) },
      {
        narration: `Rabin-Karp: pattern hash = ${pHash}, initial window hash = ${tHash}.`,
        codeTag: 'init',
        comparisons,
        auxSpace: 'O(1)',
      }
    )
  );

  for (let i = 0; i <= n - m; i++) {
    comparisons++;
    const hashHit = pHash === tHash;
    pushFrame(
      frames,
      makeTapeFrame(
        { kind: 'tape', text, pattern, offset: i, matches, auxTable: aux(tHash) },
        {
          pivotOrTarget: hashHit ? Array.from({ length: m }, (_, k) => i + k) : [],
          active: !hashHit ? [i] : [],
          narration: `Window [${i}..${i + m - 1}] hash = ${tHash} vs pattern hash = ${pHash} → ${
            hashHit ? 'Hash match! Verify characters.' : 'Hashes differ, roll window.'
          }`,
          codeTag: 'hash-check',
          comparisons,
          auxSpace: 'O(1)',
          expectedAction: {
            type: 'confirm-step',
            targets: [i],
            prompt: `Check rolling hash at shift ${i} (window=${tHash}, pattern=${pHash}).`,
            hint: hashHit ? `Hashes match (${tHash}); verify characters.` : `Hashes differ; slide window.`,
          },
        }
      )
    );

    if (hashHit) {
      let ok = true;
      for (let j = 0; j < m; j++) {
        comparisons++;
        if (text[i + j] !== pattern[j]) {
          ok = false;
          break;
        }
      }
      if (ok) {
        matches.push(i);
        pushFrame(
          frames,
          makeTapeFrame(
            { kind: 'tape', text, pattern, offset: i, matches, auxTable: aux(tHash) },
            {
              done: Array.from({ length: m }, (_, k) => i + k),
              narration: `Verified match at index ${i}!`,
              codeTag: 'match',
              comparisons,
              auxSpace: 'O(1)',
            }
          )
        );
      }
    }

    if (i < n - m) {
      tHash = (d * (tHash - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % q;
      if (tHash < 0) tHash += q;
    }
  }

  pushFrame(
    frames,
    makeTapeFrame(
      { kind: 'tape', text, pattern, offset: Math.max(0, n - m), matches, auxTable: aux(tHash) },
      {
        narration: `Rabin-Karp complete! Matches at: [${matches.join(', ') || 'none'}].`,
        codeTag: 'done',
        comparisons,
        auxSpace: 'O(1)',
      }
    )
  );
  return frames;
}

export function generateBoyerMoore(textRaw: string, patRaw: string): StepFrame[] {
  const text = (textRaw || 'ABAAABCDABC').toUpperCase();
  const pattern = (patRaw || 'ABC').toUpperCase();
  const n = text.length;
  const m = pattern.length;
  const frames: StepFrame[] = [];
  const matches: number[] = [];
  let comparisons = 0;

  const badChar: Record<string, number> = {};
  for (let i = 0; i < m; i++) badChar[pattern[i]] = i;

  const uniqueChars = Array.from(new Set(pattern.split('')));
  const auxTable = {
    title: 'Bad Character Last-Occurrence Table',
    headers: [...uniqueChars, 'Other'],
    values: [...uniqueChars.map((c) => badChar[c]), -1],
  };

  pushFrame(
    frames,
    makeTapeFrame(
      { kind: 'tape', text, pattern, offset: 0, matches, auxTable },
      {
        narration: `Boyer-Moore: built Bad Character table. Compares right-to-left starting at pat[${m - 1}].`,
        codeTag: 'init',
        comparisons,
        auxSpace: 'O(|Σ|)',
      }
    )
  );

  let s = 0;
  while (s <= n - m) {
    let j = m - 1;
    while (j >= 0) {
      comparisons++;
      const eq = pattern[j] === text[s + j];
      pushFrame(
        frames,
        makeTapeFrame(
          { kind: 'tape', text, pattern, offset: s, compareIndex: j, matches, auxTable },
          {
            active: eq ? [s + j] : [],
            swapOrReject: eq ? [] : [s + j],
            narration: `Shift ${s}: right-to-left compare text[${s + j}] ('${text[s + j]}') vs pat[${j}] ('${pattern[j]}').`,
            codeTag: 'compare',
            comparisons,
            auxSpace: 'O(|Σ|)',
            expectedAction:
              j === m - 1
                ? {
                    type: 'confirm-step',
                    targets: [s],
                    prompt: `Compare pattern right-to-left at shift ${s}.`,
                    hint: `Boyer-Moore starts at j=${m - 1} ('${pattern[m - 1]}').`,
                  }
                : undefined,
          }
        )
      );
      if (!eq) break;
      j--;
    }

    if (j < 0) {
      matches.push(s);
      pushFrame(
        frames,
        makeTapeFrame(
          { kind: 'tape', text, pattern, offset: s, matches, auxTable },
          {
            done: Array.from({ length: m }, (_, k) => s + k),
            narration: `Match found at shift ${s}!`,
            codeTag: 'match',
            comparisons,
            auxSpace: 'O(|Σ|)',
          }
        )
      );
      s += s + m < n ? m - (badChar[text[s + m]] ?? -1) : 1;
    } else {
      const shift = Math.max(1, j - (badChar[text[s + j]] ?? -1));
      pushFrame(
        frames,
        makeTapeFrame(
          { kind: 'tape', text, pattern, offset: s, matches, auxTable },
          {
            swapOrReject: [s + j],
            narration: `Mismatch on '${text[s + j]}': Bad-Char rule skips ahead by ${shift} positions.`,
            codeTag: 'shift',
            comparisons,
            auxSpace: 'O(|Σ|)',
          }
        )
      );
      s += shift;
    }
  }

  pushFrame(
    frames,
    makeTapeFrame(
      { kind: 'tape', text, pattern, offset: Math.max(0, n - m), matches, auxTable },
      {
        narration: `Boyer-Moore complete! Matches at: [${matches.join(', ') || 'none'}].`,
        codeTag: 'done',
        comparisons,
        auxSpace: 'O(|Σ|)',
      }
    )
  );
  return frames;
}
