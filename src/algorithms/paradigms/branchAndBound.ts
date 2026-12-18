import { MatrixVisualState, StepFrame } from '../../types/algorithm';
import { pushFrame } from '../helpers';
import { makeGraphFrame } from '../graphs/graphPresets';

export function generateTSPBranchAndBound(): StepFrame[] {
  const nodes = [
    { id: '0', label: '0', x: 22, y: 26, z: 1 },
    { id: '1', label: '1', x: 78, y: 26, z: -1 },
    { id: '2', label: '2', x: 78, y: 76, z: 1 },
    { id: '3', label: '3', x: 22, y: 76, z: -1 },
  ];
  const cost = [
    [0, 10, 15, 20],
    [10, 0, 35, 25],
    [15, 35, 0, 30],
    [20, 25, 30, 0],
  ];
  const edges = [
    { id: '0-1', from: '0', to: '1', weight: 10 },
    { id: '0-2', from: '0', to: '2', weight: 15 },
    { id: '0-3', from: '0', to: '3', weight: 20 },
    { id: '1-2', from: '1', to: '2', weight: 35 },
    { id: '1-3', from: '1', to: '3', weight: 25 },
    { id: '2-3', from: '2', to: '3', weight: 30 },
  ];

  const frames: StepFrame[] = [];
  let bestCost = Infinity;
  let bestPath: number[] = [];
  let comparisons = 0;

  const edgeId = (a: number, b: number) => `${Math.min(a, b)}-${Math.max(a, b)}`;

  const minOut = (u: number) => {
    let m = Infinity;
    for (let v = 0; v < 4; v++) if (u !== v) m = Math.min(m, cost[u][v]);
    return m;
  };

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes, edges, frontier: ['Best: ∞'], frontierLabel: 'TSP B&B' },
    {
      pivotOrTarget: ['0'],
      narration: `TSP Branch & Bound starting at city 0. Prune branches whose lower bound ≥ best tour.`,
      codeTag: 'init',
      comparisons,
      writes: 0,
      auxSpace: 'O(N!)',
    }
  );

  function search(path: number[], curCost: number, visited: Set<number>) {
    const last = path[path.length - 1];
    if (path.length === 4) {
      comparisons++;
      const total = curCost + cost[last][0];
      const fullPath = [...path, 0];
      const pathEdgeIds = new Set<string>();
      for (let i = 0; i < 4; i++) pathEdgeIds.add(edgeId(fullPath[i], fullPath[i + 1]));

      if (total < bestCost) {
        bestCost = total;
        bestPath = fullPath;
        makeGraphFrame(
          frames,
          {
            kind: 'graph',
            nodes,
            edges: edges.map((e) => (pathEdgeIds.has(e.id) ? { ...e, state: 'path' } : e)),
            frontier: [`Best=${bestCost}`, bestPath.join('→')],
            frontierLabel: 'New Best Tour',
          },
          {
            done: fullPath.map(String),
            narration: `Complete tour ${fullPath.join('→')} with cost ${total} < previous best! Update bestCost = ${total}.`,
            codeTag: 'update-best',
            comparisons,
            writes: bestCost,
            auxSpace: 'O(N!)',
          }
        );
      }
      return;
    }

    for (let next = 1; next < 4; next++) {
      if (visited.has(next)) continue;
      comparisons++;
      const remBound = [0, 1, 2, 3].filter((x) => !visited.has(x) && x !== next).reduce((acc, x) => acc + minOut(x), 0) + minOut(next);
      const lowerBound = curCost + cost[last][next] + remBound * 0.5;
      const eid = edgeId(last, next);

      if (lowerBound >= bestCost) {
        makeGraphFrame(
          frames,
          {
            kind: 'graph',
            nodes,
            edges: edges.map((e) => (e.id === eid ? { ...e, state: 'reject' } : e)),
            frontier: [`Bound ${lowerBound.toFixed(0)} ≥ Best ${bestCost}`],
            frontierLabel: 'PRUNED',
          },
          {
            swapOrReject: [String(next)],
            narration: `Prune branch ${[...path, next].join('→')}: lower bound ${lowerBound.toFixed(0)} ≥ bestCost (${bestCost}).`,
            codeTag: 'prune',
            comparisons,
            writes: bestCost === Infinity ? 0 : bestCost,
            auxSpace: 'O(N!)',
          }
        );
        continue;
      }

      visited.add(next);
      makeGraphFrame(
        frames,
        {
          kind: 'graph',
          nodes,
          edges: edges.map((e) => (e.id === eid ? { ...e, state: 'active' } : e)),
          frontier: [`Path: ${[...path, next].join('→')}`, `Cost: ${curCost + cost[last][next]}`],
          frontierLabel: 'Explore',
        },
        {
          active: [String(last), String(next)],
          narration: `Branch to ${[...path, next].join('→')} (cost=${curCost + cost[last][next]}, bound=${lowerBound.toFixed(0)}).`,
          codeTag: 'branch',
          comparisons,
          writes: bestCost === Infinity ? 0 : bestCost,
          auxSpace: 'O(N!)',
        }
      );
      search([...path, next], curCost + cost[last][next], visited);
      visited.delete(next);
    }
  }

  search([0], 0, new Set([0]));
  const bestEdges = new Set<string>();
  for (let i = 0; i < bestPath.length - 1; i++) bestEdges.add(edgeId(bestPath[i], bestPath[i + 1]));

  makeGraphFrame(
    frames,
    {
      kind: 'graph',
      nodes,
      edges: edges.map((e) => (bestEdges.has(e.id) ? { ...e, state: 'mst' } : e)),
      frontier: [`Optimal: ${bestPath.join('→')}`, `Cost = ${bestCost}`],
      frontierLabel: 'Done',
    },
    {
      done: ['0', '1', '2', '3'],
      narration: `TSP Branch & Bound complete! Optimal tour ${bestPath.join('→')} has minimum cost ${bestCost}.`,
      codeTag: 'done',
      comparisons,
      writes: bestCost,
      auxSpace: 'O(N!)',
    }
  );
  return frames;
}

export function generateKnapsackBranchAndBound(): StepFrame[] {
  const items = [
    { id: 'I1', w: 2, v: 40 },
    { id: 'I2', w: 3, v: 50 },
    { id: 'I3', w: 5, v: 60 },
    { id: 'I4', w: 4, v: 32 },
  ];
  const W = 7;
  const frames: StepFrame[] = [];
  const logRows: (string | number)[][] = [];
  let maxProfit = 0;
  let comparisons = 0;

  const bound = (idx: number, curW: number, curV: number): number => {
    if (curW >= W) return 0;
    let b = curV;
    let totW = curW;
    let j = idx;
    while (j < items.length && totW + items[j].w <= W) {
      totW += items[j].w;
      b += items[j].v;
      j++;
    }
    if (j < items.length) {
      b += ((W - totW) * items[j].v) / items[j].w;
    }
    return +b.toFixed(1);
  };

  const snap = (status: 'active' | 'reject' | 'done', narration: string, codeTag: string) => {
    const rows = Math.max(1, logRows.length);
    const state: MatrixVisualState = {
      kind: 'matrix',
      mode: 'dp',
      rows,
      cols: 5,
      colHeaders: ['Decision', 'Weight', 'Profit', 'Upper Bound', 'Action'],
      cells: logRows.length ? logRows.map((r) => [...r]) : [['Root', 0, 0, bound(0, 0, 0), 'START']],
      activeCell: status === 'active' ? [rows - 1, 4] : undefined,
      rejectCells: status === 'reject' ? [[rows - 1, 4]] : undefined,
      doneCells: status === 'done' ? [[rows - 1, 4]] : undefined,
    };
    pushFrame(frames, {
      state,
      activeIndices: [],
      pivotOrTargetIndices: [],
      swapOrRejectIndices: [],
      doneIndices: [],
      narration,
      codeTag,
      metrics: { comparisons, writes: maxProfit, auxSpace: 'O(n)' },
    });
  };

  snap('active', `0/1 Knapsack Branch & Bound (W=${W}). Items sorted by V/W ratio.`, 'init');

  function dfs(idx: number, w: number, v: number, taken: string[]) {
    if (w <= W && v > maxProfit) {
      maxProfit = v;
      logRows.push([taken.join('+') || '∅', w, v, bound(idx, w, v), `NEW BEST (${v})`]);
      snap('done', `Best feasible profit updated to ${maxProfit} (items: ${taken.join(', ') || 'none'}).`, 'best');
    }
    if (idx === items.length) return;

    const it = items[idx];
    // Include branch
    comparisons++;
    if (w + it.w <= W) {
      const ubInc = bound(idx + 1, w + it.w, v + it.v);
      if (ubInc > maxProfit) {
        logRows.push([`+${it.id}`, w + it.w, v + it.v, ubInc, 'BRANCH IN']);
        snap('active', `Include ${it.id}: w=${w + it.w}, v=${v + it.v}, UB=${ubInc} > ${maxProfit}.`, 'branch');
        dfs(idx + 1, w + it.w, v + it.v, [...taken, it.id]);
      } else {
        logRows.push([`+${it.id}`, w + it.w, v + it.v, ubInc, 'PRUNED']);
        snap('reject', `Prune +${it.id}: UB=${ubInc} ≤ maxProfit (${maxProfit}).`, 'prune');
      }
    } else {
      logRows.push([`+${it.id}`, w + it.w, v + it.v, 0, 'OVERWEIGHT']);
      snap('reject', `Prune +${it.id}: weight ${w + it.w} > W (${W}).`, 'prune');
    }

    // Exclude branch
    comparisons++;
    const ubExc = bound(idx + 1, w, v);
    if (ubExc > maxProfit) {
      logRows.push([`-${it.id}`, w, v, ubExc, 'BRANCH OUT']);
      snap('active', `Exclude ${it.id}: w=${w}, v=${v}, UB=${ubExc} > ${maxProfit}.`, 'branch');
      dfs(idx + 1, w, v, taken);
    } else {
      logRows.push([`-${it.id}`, w, v, ubExc, 'PRUNED']);
      snap('reject', `Prune -${it.id}: UB=${ubExc} ≤ maxProfit (${maxProfit}).`, 'prune');
    }
  }

  dfs(0, 0, 0, []);
  return frames;
}
