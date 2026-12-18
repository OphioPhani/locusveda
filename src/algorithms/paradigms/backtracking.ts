import { MatrixVisualState, StepFrame } from '../../types/algorithm';
import { pushFrame } from '../helpers';
import { makeGraphFrame } from '../graphs/graphPresets';

function pushBoard(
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
      rejectCells: state.rejectCells ? [...state.rejectCells] : undefined,
      doneCells: state.doneCells ? [...state.doneCells] : undefined,
      fixedCells: state.fixedCells ? [...state.fixedCells] : undefined,
    },
    activeIndices: state.activeCell ? [`${state.activeCell[0]}-${state.activeCell[1]}`] : [],
    pivotOrTargetIndices: [],
    swapOrRejectIndices: (state.rejectCells ?? []).map(([r, c]) => `${r}-${c}`),
    doneIndices: (state.doneCells ?? []).map(([r, c]) => `${r}-${c}`),
    narration,
    codeTag,
    metrics: { comparisons, writes, auxSpace },
    expectedAction: state.activeCell
      ? {
          type: 'pick-cell',
          targets: [`${state.activeCell[0]}-${state.activeCell[1]}`],
          prompt: `Click cell (${state.activeCell[0]}, ${state.activeCell[1]}) to test this placement.`,
          hint: narration,
        }
      : undefined,
  });
}

export function generateNQueens(nRaw?: number): StepFrame[] {
  const N = Math.max(4, Math.min(6, nRaw || 4));
  const board: (string | null)[][] = Array.from({ length: N }, () => new Array(N).fill(null));
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;
  let solved = false;

  const queenCells = (): [number, number][] => {
    const out: [number, number][] = [];
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (board[r][c] === '♛') out.push([r, c]);
      }
    }
    return out;
  };

  pushBoard(
    frames,
    { kind: 'matrix', mode: 'board', rows: N, cols: N, cells: board },
    `N-Queens (${N}×${N}): place ${N} non-attacking queens row by row.`,
    'init',
    comparisons,
    writes,
    `O(N)`
  );

  const isSafe = (row: number, col: number): boolean => {
    for (let r = 0; r < row; r++) {
      comparisons++;
      if (board[r][col] === '♛') return false;
      const d = row - r;
      if (col - d >= 0 && board[r][col - d] === '♛') return false;
      if (col + d < N && board[r][col + d] === '♛') return false;
    }
    return true;
  };

  function solve(row: number) {
    if (solved) return;
    if (row === N) {
      solved = true;
      pushBoard(
        frames,
        { kind: 'matrix', mode: 'board', rows: N, cols: N, cells: board, doneCells: queenCells() },
        `Found valid ${N}-Queens solution!`,
        'done',
        comparisons,
        writes,
        `O(N)`
      );
      return;
    }

    for (let col = 0; col < N; col++) {
      if (solved) return;
      const safe = isSafe(row, col);
      if (safe) {
        board[row][col] = '♛';
        writes++;
        pushBoard(
          frames,
          {
            kind: 'matrix',
            mode: 'board',
            rows: N,
            cols: N,
            cells: board,
            activeCell: [row, col],
            doneCells: queenCells(),
          },
          `Row ${row}, Col ${col} is safe → place Queen.`,
          'place',
          comparisons,
          writes,
          `O(N)`
        );
        solve(row + 1);
        if (!solved) {
          board[row][col] = null;
          writes++;
          pushBoard(
            frames,
            {
              kind: 'matrix',
              mode: 'board',
              rows: N,
              cols: N,
              cells: board,
              rejectCells: [[row, col]],
              doneCells: queenCells(),
            },
            `Dead end below row ${row} → backtrack and remove Queen from (${row}, ${col}).`,
            'backtrack',
            comparisons,
            writes,
            `O(N)`
          );
        }
      } else {
        pushBoard(
          frames,
          {
            kind: 'matrix',
            mode: 'board',
            rows: N,
            cols: N,
            cells: board,
            rejectCells: [[row, col]],
            doneCells: queenCells(),
          },
          `Conflict at (${row}, ${col}) — attacked by existing queen.`,
          'conflict',
          comparisons,
          writes,
          `O(N)`
        );
      }
    }
  }

  solve(0);
  return frames;
}

export function generateSudokuSolver(): StepFrame[] {
  // Clean 4x4 Sudoku for crisp visual clarity and fast backtracking frames
  const N = 4;
  const grid: (number | null)[][] = [
    [1, null, null, 4],
    [null, null, 1, null],
    [null, 3, null, null],
    [2, null, null, 3],
  ];
  const fixed: [number, number][] = [];
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (grid[r][c] !== null) fixed.push([r, c]);
    }
  }

  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;
  let solved = false;

  pushBoard(
    frames,
    { kind: 'matrix', mode: 'sudoku', rows: N, cols: N, cells: grid, fixedCells: fixed },
    `4×4 Sudoku Solver: fill digits 1–4 without repeating in any row, column, or 2×2 box.`,
    'init',
    comparisons,
    writes,
    `O(N²)`
  );

  const isValid = (r: number, c: number, val: number): boolean => {
    for (let k = 0; k < N; k++) {
      comparisons++;
      if (grid[r][k] === val || grid[k][c] === val) return false;
    }
    const br = Math.floor(r / 2) * 2;
    const bc = Math.floor(c / 2) * 2;
    for (let dr = 0; dr < 2; dr++) {
      for (let dc = 0; dc < 2; dc++) {
        if (grid[br + dr][bc + dc] === val) return false;
      }
    }
    return true;
  };

  function solve(): boolean {
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (grid[r][c] === null) {
          for (let d = 1; d <= N; d++) {
            if (isValid(r, c, d)) {
              grid[r][c] = d;
              writes++;
              pushBoard(
                frames,
                {
                  kind: 'matrix',
                  mode: 'sudoku',
                  rows: N,
                  cols: N,
                  cells: grid,
                  activeCell: [r, c],
                  fixedCells: fixed,
                },
                `Try ${d} at (${r}, ${c}) — valid in row, col, and 2×2 box.`,
                'try',
                comparisons,
                writes,
                `O(N²)`
              );
              if (solve()) return true;
              grid[r][c] = null;
              writes++;
              pushBoard(
                frames,
                {
                  kind: 'matrix',
                  mode: 'sudoku',
                  rows: N,
                  cols: N,
                  cells: grid,
                  rejectCells: [[r, c]],
                  fixedCells: fixed,
                },
                `Backtrack at (${r}, ${c}) — reset cell.`,
                'backtrack',
                comparisons,
                writes,
                `O(N²)`
              );
            }
          }
          return false;
        }
      }
    }
    solved = true;
    return true;
  }

  solve();
  if (solved) {
    const allCells: [number, number][] = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) allCells.push([r, c]);
    pushBoard(
      frames,
      { kind: 'matrix', mode: 'sudoku', rows: N, cols: N, cells: grid, doneCells: allCells, fixedCells: fixed },
      `Sudoku solved cleanly!`,
      'done',
      comparisons,
      writes,
      `O(N²)`
    );
  }
  return frames;
}

export function generateGraphColoring(): StepFrame[] {
  const nodes = [
    { id: 'A', label: 'A', x: 25, y: 25, z: 0.8 },
    { id: 'B', label: 'B', x: 75, y: 25, z: -0.8 },
    { id: 'C', label: 'C', x: 50, y: 55, z: 0 },
    { id: 'D', label: 'D', x: 22, y: 80, z: -0.8 },
    { id: 'E', label: 'E', x: 78, y: 80, z: 0.8 },
  ];
  const edges = [
    { id: 'A-B', from: 'A', to: 'B' },
    { id: 'A-C', from: 'A', to: 'C' },
    { id: 'B-C', from: 'B', to: 'C' },
    { id: 'C-D', from: 'C', to: 'D' },
    { id: 'C-E', from: 'C', to: 'E' },
    { id: 'D-E', from: 'D', to: 'E' },
    { id: 'A-D', from: 'A', to: 'D' },
  ];
  const adj: Record<string, string[]> = {};
  for (const n of nodes) adj[n.id] = [];
  for (const e of edges) {
    adj[e.from].push(e.to);
    adj[e.to].push(e.from);
  }

  const colors: Record<string, number> = {};
  const colorNames = ['', 'C1 (Blue)', 'C2 (Yellow)', 'C3 (Green)'];
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let solved = false;

  const snap = (activeId: string | undefined, rejectId: string | undefined, narration: string, codeTag: string) => {
    makeGraphFrame(
      frames,
      {
        kind: 'graph',
        nodes: nodes.map((n) => ({
          ...n,
          dist: colors[n.id] ? `C${colors[n.id]}` : '?',
          colorGroup: colors[n.id],
        })),
        edges,
        frontier: nodes.map((n) => `${n.id}:${colors[n.id] ? `C${colors[n.id]}` : '-'}`),
        frontierLabel: '3-Coloring',
      },
      {
        active: activeId ? [activeId] : [],
        swapOrReject: rejectId ? [rejectId] : [],
        done: Object.keys(colors),
        narration,
        codeTag,
        comparisons,
        writes: Object.keys(colors).length,
        auxSpace: 'O(V)',
      }
    );
  };

  snap(undefined, undefined, `M-Coloring (m = 3): assign colors so no adjacent vertices share a color.`, 'init');

  function solve(idx: number) {
    if (solved) return;
    if (idx === nodes.length) {
      solved = true;
      snap(undefined, undefined, `Valid 3-Coloring found for all ${nodes.length} vertices!`, 'done');
      return;
    }
    const u = nodes[idx].id;
    for (let c = 1; c <= 3; c++) {
      if (solved) return;
      comparisons++;
      const conflict = adj[u].some((v) => colors[v] === c);
      if (!conflict) {
        colors[u] = c;
        snap(u, undefined, `Assign ${colorNames[c]} to vertex ${u}.`, 'assign');
        solve(idx + 1);
        if (!solved) {
          delete colors[u];
          snap(undefined, u, `Backtrack: remove color from ${u}.`, 'backtrack');
        }
      } else {
        snap(undefined, u, `Color C${c} conflicts with a neighbor of ${u}.`, 'conflict');
      }
    }
  }

  solve(0);
  return frames;
}

export function generateSubsetSum(numsRaw?: number[], targetRaw?: number): StepFrame[] {
  const nums = (numsRaw && numsRaw.length ? numsRaw : [3, 4, 5, 2]).slice(0, 6);
  const target = Math.max(1, targetRaw || 9);
  const frames: StepFrame[] = [];
  const rows = nums.length + 1;
  const cols = target + 1;
  const dp: string[][] = Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => (j === 0 ? 'T' : i === 0 ? 'F' : ''))
  );
  let comparisons = 0;
  let writes = 0;

  const snap = (r?: number, c?: number, narration = '', codeTag = 'step') => {
    pushFrame(frames, {
      state: {
        kind: 'matrix',
        mode: 'dp',
        rows,
        cols,
        rowHeaders: ['∅', ...nums.map(String)],
        colHeaders: Array.from({ length: cols }, (_, k) => `${k}`),
        cells: dp.map((row) => [...row]),
        activeCell: r !== undefined && c !== undefined ? [r, c] : undefined,
        doneCells: r === undefined && dp[rows - 1][target] === 'T' ? [[rows - 1, target]] : undefined,
      },
      activeIndices: r !== undefined && c !== undefined ? [`${r}-${c}`] : [],
      pivotOrTargetIndices: [],
      swapOrRejectIndices: [],
      doneIndices: [],
      narration,
      codeTag,
      metrics: { comparisons, writes, auxSpace: 'O(n·T)' },
    });
  };

  snap(undefined, undefined, `Subset Sum for [${nums.join(', ')}], target = ${target}.`, 'init');

  for (let i = 1; i <= nums.length; i++) {
    const val = nums[i - 1];
    for (let s = 1; s <= target; s++) {
      comparisons++;
      const can = dp[i - 1][s] === 'T' || (s >= val && dp[i - 1][s - val] === 'T');
      dp[i][s] = can ? 'T' : 'F';
      writes++;
      snap(i, s, `Subset using first ${i} items for sum ${s}: ${can ? 'TRUE' : 'FALSE'}.`, 'step');
    }
  }

  snap(
    undefined,
    undefined,
    `Subset Sum complete: target ${target} is ${dp[nums.length][target] === 'T' ? 'ACHIEVABLE' : 'NOT achievable'}.`,
    'done'
  );
  return frames;
}
