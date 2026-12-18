import { MatrixVisualState, StepFrame } from '../../types/algorithm';
import { pushFrame } from '../helpers';

function pushMatrix(
  frames: StepFrame[],
  state: MatrixVisualState,
  narration: string,
  codeTag: string,
  comparisons: number,
  writes: number,
  auxSpace: string
) {
  pushFrame(frames, {
    state: {
      ...state,
      cells: state.cells.map((r) => [...r]),
      highlightCells: state.highlightCells ? [...state.highlightCells] : undefined,
      doneCells: state.doneCells ? [...state.doneCells] : undefined,
    },
    activeIndices: state.activeCell ? [`${state.activeCell[0]}-${state.activeCell[1]}`] : [],
    pivotOrTargetIndices: (state.highlightCells ?? []).map(([r, c]) => `${r}-${c}`),
    swapOrRejectIndices: [],
    doneIndices: (state.doneCells ?? []).map(([r, c]) => `${r}-${c}`),
    narration,
    codeTag,
    metrics: { comparisons, writes, auxSpace },
    expectedAction: state.activeCell
      ? {
          type: 'pick-cell',
          targets: [`${state.activeCell[0]}-${state.activeCell[1]}`],
          prompt: `Click cell (${state.activeCell[0]}, ${state.activeCell[1]}) to compute next DP transition.`,
          hint: narration,
        }
      : undefined,
  });
}

export function generateKnapsack01(capRaw?: string): StepFrame[] {
  const weights = [1, 3, 4, 5];
  const values = [1, 4, 5, 7];
  const W = Math.max(3, Math.min(8, Number(capRaw) || 7));
  const n = weights.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(W + 1).fill(0));
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;

  const rowHeaders = ['0', ...weights.map((w, i) => `i${i + 1}(w${w},v${values[i]})`)];
  const colHeaders = Array.from({ length: W + 1 }, (_, w) => `w=${w}`);

  pushMatrix(
    frames,
    { kind: 'matrix', mode: 'dp', rows: n + 1, cols: W + 1, rowHeaders, colHeaders, cells: dp },
    `Initialize 0/1 Knapsack DP table (${n + 1}×${W + 1}) for capacity W=${W}.`,
    'init',
    comparisons,
    writes,
    `O(n·W)`
  );

  for (let i = 1; i <= n; i++) {
    for (let w = 1; w <= W; w++) {
      comparisons++;
      const wi = weights[i - 1];
      const vi = values[i - 1];
      const deps: [number, number][] = [[i - 1, w]];
      if (wi <= w) {
        deps.push([i - 1, w - wi]);
        dp[i][w] = Math.max(dp[i - 1][w], vi + dp[i - 1][w - wi]);
      } else {
        dp[i][w] = dp[i - 1][w];
      }
      writes++;
      pushMatrix(
        frames,
        {
          kind: 'matrix',
          mode: 'dp',
          rows: n + 1,
          cols: W + 1,
          rowHeaders,
          colHeaders,
          cells: dp,
          activeCell: [i, w],
          highlightCells: deps,
        },
        `dp[${i}][${w}] = ${dp[i][w]} (${
          wi <= w ? `max(skip=${dp[i - 1][w]}, take=${vi}+${dp[i - 1][w - wi]})` : `w_${i}=${wi} > ${w}, skip`
        }).`,
        'transition',
        comparisons,
        writes,
        `O(n·W)`
      );
    }
  }

  pushMatrix(
    frames,
    {
      kind: 'matrix',
      mode: 'dp',
      rows: n + 1,
      cols: W + 1,
      rowHeaders,
      colHeaders,
      cells: dp,
      doneCells: [[n, W]],
    },
    `0/1 Knapsack complete! Optimal value for W=${W} is dp[${n}][${W}] = ${dp[n][W]}.`,
    'done',
    comparisons,
    writes,
    `O(n·W)`
  );
  return frames;
}

export function generateLCS(s1Raw?: string, s2Raw?: string): StepFrame[] {
  const s1 = (s1Raw || 'AGGTAB').toUpperCase().slice(0, 7);
  const s2 = (s2Raw || 'GXTXAYB').toUpperCase().slice(0, 7);
  const m = s1.length;
  const n = s2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;

  const rowHeaders = ['∅', ...s1.split('')];
  const colHeaders = ['∅', ...s2.split('')];

  pushMatrix(
    frames,
    { kind: 'matrix', mode: 'dp', rows: m + 1, cols: n + 1, rowHeaders, colHeaders, cells: dp },
    `Initialize LCS table for "${s1}" vs "${s2}".`,
    'init',
    comparisons,
    writes,
    `O(m·n)`
  );

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      comparisons++;
      const eq = s1[i - 1] === s2[j - 1];
      const deps: [number, number][] = eq ? [[i - 1, j - 1]] : [[i - 1, j], [i, j - 1]];
      dp[i][j] = eq ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
      writes++;
      pushMatrix(
        frames,
        {
          kind: 'matrix',
          mode: 'dp',
          rows: m + 1,
          cols: n + 1,
          rowHeaders,
          colHeaders,
          cells: dp,
          activeCell: [i, j],
          highlightCells: deps,
        },
        `'${s1[i - 1]}' ${eq ? '==' : '!='} '${s2[j - 1]}' → dp[${i}][${j}] = ${dp[i][j]}.`,
        eq ? 'match' : 'mismatch',
        comparisons,
        writes,
        `O(m·n)`
      );
    }
  }

  pushMatrix(
    frames,
    {
      kind: 'matrix',
      mode: 'dp',
      rows: m + 1,
      cols: n + 1,
      rowHeaders,
      colHeaders,
      cells: dp,
      doneCells: [[m, n]],
    },
    `LCS length for "${s1}" & "${s2}" is ${dp[m][n]}!`,
    'done',
    comparisons,
    writes,
    `O(m·n)`
  );
  return frames;
}

export function generateMatrixChain(dimsRaw?: number[]): StepFrame[] {
  const p = dimsRaw && dimsRaw.length >= 4 ? dimsRaw.slice(0, 6) : [10, 30, 5, 60];
  const n = p.length - 1;
  const dp: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;
  const headers = Array.from({ length: n }, (_, i) => `M${i + 1}`);

  pushMatrix(
    frames,
    { kind: 'matrix', mode: 'dp', rows: n, cols: n, rowHeaders: headers, colHeaders: headers, cells: dp },
    `Matrix Chain Multiplication for dimensions [${p.join('×')}]: diagonal dp[i][i] = 0.`,
    'init',
    comparisons,
    writes,
    `O(n²)`
  );

  for (let L = 2; L <= n; L++) {
    for (let i = 0; i <= n - L; i++) {
      const j = i + L - 1;
      dp[i][j] = Infinity;
      for (let k = i; k < j; k++) {
        comparisons++;
        const q = dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1];
        if (q < dp[i][j]) {
          dp[i][j] = q;
          writes++;
          pushMatrix(
            frames,
            {
              kind: 'matrix',
              mode: 'dp',
              rows: n,
              cols: n,
              rowHeaders: headers,
              colHeaders: headers,
              cells: dp.map((r) => r.map((v) => (v === Infinity ? '∞' : v))),
              activeCell: [i, j],
              highlightCells: [
                [i, k],
                [k + 1, j],
              ],
            },
            `Chain M${i + 1}..M${j + 1} split at k=${k + 1}: cost = ${q}.`,
            'split',
            comparisons,
            writes,
            `O(n²)`
          );
        }
      }
    }
  }

  pushMatrix(
    frames,
    {
      kind: 'matrix',
      mode: 'dp',
      rows: n,
      cols: n,
      rowHeaders: headers,
      colHeaders: headers,
      cells: dp,
      doneCells: [[0, n - 1]],
    },
    `Minimum scalar multiplications = ${dp[0][n - 1]}.`,
    'done',
    comparisons,
    writes,
    `O(n²)`
  );
  return frames;
}

export function generateEditDistance(s1Raw?: string, s2Raw?: string): StepFrame[] {
  const s1 = (s1Raw || 'KITTEN').toUpperCase().slice(0, 7);
  const s2 = (s2Raw || 'SITTING').toUpperCase().slice(0, 7);
  const m = s1.length;
  const n = s2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;

  const rowHeaders = ['∅', ...s1.split('')];
  const colHeaders = ['∅', ...s2.split('')];

  pushMatrix(
    frames,
    { kind: 'matrix', mode: 'dp', rows: m + 1, cols: n + 1, rowHeaders, colHeaders, cells: dp },
    `Initialize Levenshtein Edit Distance table ("${s1}" → "${s2}").`,
    'init',
    comparisons,
    writes,
    `O(m·n)`
  );

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      comparisons++;
      const eq = s1[i - 1] === s2[j - 1];
      dp[i][j] = eq
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      writes++;
      pushMatrix(
        frames,
        {
          kind: 'matrix',
          mode: 'dp',
          rows: m + 1,
          cols: n + 1,
          rowHeaders,
          colHeaders,
          cells: dp,
          activeCell: [i, j],
          highlightCells: [
            [i - 1, j - 1],
            [i - 1, j],
            [i, j - 1],
          ],
        },
        `'${s1[i - 1]}' vs '${s2[j - 1]}' → dp[${i}][${j}] = ${dp[i][j]}.`,
        eq ? 'same' : 'edit',
        comparisons,
        writes,
        `O(m·n)`
      );
    }
  }

  pushMatrix(
    frames,
    {
      kind: 'matrix',
      mode: 'dp',
      rows: m + 1,
      cols: n + 1,
      rowHeaders,
      colHeaders,
      cells: dp,
      doneCells: [[m, n]],
    },
    `Minimum Edit Distance("${s1}", "${s2}") = ${dp[m][n]} operations.`,
    'done',
    comparisons,
    writes,
    `O(m·n)`
  );
  return frames;
}

export function generateCoinChange(coinsRaw?: number[], amountRaw?: number): StepFrame[] {
  const coins = (coinsRaw && coinsRaw.length ? coinsRaw : [1, 3, 4]).filter((c) => c > 0).slice(0, 5);
  const amount = Math.max(2, Math.min(12, amountRaw || 6));
  const INF = 99;
  const dp: number[] = new Array(amount + 1).fill(INF);
  dp[0] = 0;
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;

  const colHeaders = Array.from({ length: amount + 1 }, (_, a) => `${a}`);
  const snap = (activeA: number | undefined, deps: number[], narration: string, codeTag: string) => {
    pushMatrix(
      frames,
      {
        kind: 'matrix',
        mode: 'dp',
        rows: 1,
        cols: amount + 1,
        rowHeaders: ['minCoins'],
        colHeaders,
        cells: [dp.map((v) => (v >= INF ? '∞' : v))],
        activeCell: activeA !== undefined ? [0, activeA] : undefined,
        highlightCells: deps.map((a) => [0, a]),
        doneCells: activeA === undefined ? [[0, amount]] : undefined,
      },
      narration,
      codeTag,
      comparisons,
      writes,
      `O(amount)`
    );
  };

  snap(undefined, [], `Coin Change DP: coins = [${coins.join(', ')}], target amount = ${amount}.`, 'init');

  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (a - c >= 0) {
        comparisons++;
        if (dp[a - c] + 1 < dp[a]) {
          dp[a] = dp[a - c] + 1;
          writes++;
          snap(a, [a - c], `Amount ${a}: using coin ${c} gives 1 + dp[${a - c}] = ${dp[a]} coins.`, 'transition');
        }
      }
    }
  }

  snap(undefined, [], `Minimum coins for amount ${amount} = ${dp[amount] >= INF ? 'impossible' : dp[amount]}.`, 'done');
  return frames;
}
