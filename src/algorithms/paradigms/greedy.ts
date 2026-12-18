import { GraphEdge, GraphNode, MatrixVisualState, StepFrame } from '../../types/algorithm';
import { pushFrame } from '../helpers';
import { makeGraphFrame } from '../graphs/graphPresets';
import { layoutBinaryForest } from '../../utils/treeLayout';

function makeMatrixFrame(
  frames: StepFrame[],
  state: MatrixVisualState,
  opts: {
    narration: string;
    codeTag: string;
    comparisons: number;
    writes: number;
    auxSpace: string;
    expectedAction?: StepFrame['expectedAction'];
  }
) {
  pushFrame(frames, {
    state: {
      ...state,
      cells: state.cells.map((r) => [...r]),
      highlightCells: state.highlightCells ? [...state.highlightCells] : undefined,
      rejectCells: state.rejectCells ? [...state.rejectCells] : undefined,
      doneCells: state.doneCells ? [...state.doneCells] : undefined,
    },
    activeIndices: state.activeCell ? [`${state.activeCell[0]}-${state.activeCell[1]}`] : [],
    pivotOrTargetIndices: [],
    swapOrRejectIndices: (state.rejectCells ?? []).map(([r, c]) => `${r}-${c}`),
    doneIndices: (state.doneCells ?? []).map(([r, c]) => `${r}-${c}`),
    narration: opts.narration,
    codeTag: opts.codeTag,
    metrics: { comparisons: opts.comparisons, writes: opts.writes, auxSpace: opts.auxSpace },
    expectedAction: opts.expectedAction,
  });
}

export function generateActivitySelection(): StepFrame[] {
  const activities = [
    { id: 'A1', start: 1, end: 4 },
    { id: 'A2', start: 3, end: 5 },
    { id: 'A3', start: 0, end: 6 },
    { id: 'A4', start: 5, end: 7 },
    { id: 'A5', start: 3, end: 9 },
    { id: 'A6', start: 5, end: 9 },
    { id: 'A7', start: 6, end: 10 },
    { id: 'A8', start: 8, end: 11 },
  ];
  const sorted = [...activities].sort((a, b) => a.end - b.end);
  const frames: StepFrame[] = [];
  const chosen: number[] = [];
  const rejected: number[] = [];
  let lastEnd = -1;
  let comparisons = 0;

  const buildCells = () =>
    sorted.map((a, idx) => [
      a.id,
      a.start,
      a.end,
      chosen.includes(idx) ? 'PICKED' : rejected.includes(idx) ? 'CONFLICT' : 'PENDING',
    ]);

  const snap = (row: number | undefined, narration: string, codeTag: string) => {
    makeMatrixFrame(
      frames,
      {
        kind: 'matrix',
        mode: 'dp',
        rows: sorted.length,
        cols: 4,
        colHeaders: ['ID', 'Start', 'Finish', 'Status'],
        cells: buildCells(),
        activeCell: row !== undefined ? [row, 3] : undefined,
        doneCells: chosen.map((r) => [r, 3]),
        rejectCells: rejected.map((r) => [r, 3]),
      },
      { narration, codeTag, comparisons, writes: chosen.length, auxSpace: 'O(1)' }
    );
  };

  snap(undefined, `Sort activities by earliest finish time. Greedily select non-overlapping intervals.`, 'sort');

  for (let i = 0; i < sorted.length; i++) {
    comparisons++;
    const a = sorted[i];
    if (a.start >= lastEnd) {
      chosen.push(i);
      lastEnd = a.end;
      snap(i, `Pick ${a.id} [${a.start}, ${a.end}] (start ${a.start} ≥ last finish).`, 'pick');
    } else {
      rejected.push(i);
      snap(i, `Skip ${a.id} [${a.start}, ${a.end}] — overlaps with last finish (${lastEnd}).`, 'skip');
    }
  }

  snap(undefined, `Activity Selection complete! Selected ${chosen.length} activities.`, 'done');
  return frames;
}

export function generateHuffmanCoding(): StepFrame[] {
  const freqs = [
    { char: 'F', f: 5 },
    { char: 'E', f: 9 },
    { char: 'C', f: 12 },
    { char: 'B', f: 13 },
    { char: 'D', f: 16 },
    { char: 'A', f: 45 },
  ];
  interface HNode {
    id: string;
    label: string;
    freq: number;
    left?: HNode;
    right?: HNode;
  }

  let pq: HNode[] = freqs.map((x, idx) => ({ id: `L${idx}`, label: `${x.char}:${x.f}`, freq: x.f }));
  const frames: StepFrame[] = [];
  let mergeCount = 0;
  let comparisons = 0;

  const layoutForest = (roots: HNode[]): { nodes: GraphNode[]; edges: GraphEdge[] } =>
    layoutBinaryForest(roots, { directed: true, edgeWeights: [0, 1] });

  makeGraphFrame(
    frames,
    { kind: 'graph', ...layoutForest(pq), frontier: pq.map((x) => x.label), frontierLabel: 'Min-Heap' },
    {
      narration: `Initialize Huffman Min-Heap with 6 character frequencies.`,
      codeTag: 'init',
      comparisons,
      writes: 0,
      auxSpace: 'O(n)',
    }
  );

  while (pq.length > 1) {
    pq.sort((a, b) => a.freq - b.freq);
    comparisons += pq.length;
    const left = pq.shift()!;
    const right = pq.shift()!;
    mergeCount++;
    const parent: HNode = {
      id: `M${mergeCount}`,
      label: `${left.freq + right.freq}`,
      freq: left.freq + right.freq,
      left,
      right,
    };
    pq.push(parent);
    const g = layoutForest(pq);
    makeGraphFrame(
      frames,
      { kind: 'graph', ...g, frontier: pq.map((x) => x.label), frontierLabel: 'Min-Heap' },
      {
        active: [left.id, right.id],
        done: [parent.id],
        narration: `Extract two smallest (${left.label}, ${right.label}) → merge into internal node ${parent.freq}.`,
        codeTag: 'merge',
        comparisons,
        writes: mergeCount,
        auxSpace: 'O(n)',
      }
    );
  }

  return frames;
}

export function generateFractionalKnapsack(): StepFrame[] {
  const items = [
    { id: 'Item 1', w: 10, v: 60 },
    { id: 'Item 2', w: 20, v: 100 },
    { id: 'Item 3', w: 30, v: 120 },
  ].map((it) => ({ ...it, ratio: +(it.v / it.w).toFixed(2) }));
  items.sort((a, b) => b.ratio - a.ratio);

  const cap = 50;
  let rem = cap;
  let totalVal = 0;
  const frames: StepFrame[] = [];
  const taken: string[] = items.map(() => '0%');
  const doneRows: [number, number][] = [];
  let comparisons = 0;

  const snap = (row: number | undefined, narration: string, codeTag: string) => {
    makeMatrixFrame(
      frames,
      {
        kind: 'matrix',
        mode: 'dp',
        rows: items.length,
        cols: 5,
        colHeaders: ['Item', 'Weight', 'Value', 'V/W', 'Taken'],
        cells: items.map((it, i) => [it.id, it.w, it.v, it.ratio, taken[i]]),
        activeCell: row !== undefined ? [row, 4] : undefined,
        doneCells: doneRows,
      },
      { narration, codeTag, comparisons, writes: doneRows.length, auxSpace: 'O(1)' }
    );
  };

  snap(undefined, `Sort items descending by Value/Weight ratio. Capacity W = ${cap}.`, 'sort');

  for (let i = 0; i < items.length; i++) {
    comparisons++;
    const it = items[i];
    if (rem >= it.w) {
      rem -= it.w;
      totalVal += it.v;
      taken[i] = `100% (+${it.v})`;
      doneRows.push([i, 4]);
      snap(i, `Take 100% of ${it.id} (w=${it.w}, v=${it.v}). Remaining cap=${rem}, total=${totalVal}.`, 'take-full');
    } else if (rem > 0) {
      const frac = rem / it.w;
      const gain = +(it.v * frac).toFixed(1);
      totalVal += gain;
      taken[i] = `${Math.round(frac * 100)}% (+${gain})`;
      rem = 0;
      doneRows.push([i, 4]);
      snap(i, `Take ${Math.round(frac * 100)}% fraction of ${it.id} (+${gain}). Knapsack full! Total = ${totalVal}.`, 'take-frac');
      break;
    }
  }

  return frames;
}

export function generateJobSequencing(): StepFrame[] {
  const jobs = [
    { id: 'J1', d: 2, p: 100 },
    { id: 'J2', d: 1, p: 19 },
    { id: 'J3', d: 2, p: 27 },
    { id: 'J4', d: 1, p: 25 },
    { id: 'J5', d: 3, p: 15 },
  ].sort((a, b) => b.p - a.p);

  const maxD = 3;
  const slots: (string | null)[] = new Array(maxD).fill(null);
  let profit = 0;
  const frames: StepFrame[] = [];
  let comparisons = 0;

  const snap = (row: number | undefined, narration: string, codeTag: string) => {
    makeMatrixFrame(
      frames,
      {
        kind: 'matrix',
        mode: 'dp',
        rows: jobs.length,
        cols: 4,
        colHeaders: ['Job', 'Deadline', 'Profit', 'Slot Assigned'],
        cells: jobs.map((j) => {
          const sIdx = slots.indexOf(j.id);
          return [j.id, j.d, j.p, sIdx >= 0 ? `t=${sIdx + 1}` : '—'];
        }),
        activeCell: row !== undefined ? [row, 3] : undefined,
      },
      { narration, codeTag, comparisons, writes: profit, auxSpace: `O(${maxD})` }
    );
  };

  snap(undefined, `Sort jobs descending by profit. Schedule each in latest free slot ≤ deadline.`, 'sort');

  for (let i = 0; i < jobs.length; i++) {
    const job = jobs[i];
    let assigned = false;
    for (let t = Math.min(maxD, job.d) - 1; t >= 0; t--) {
      comparisons++;
      if (!slots[t]) {
        slots[t] = job.id;
        profit += job.p;
        assigned = true;
        snap(i, `Schedule ${job.id} (profit ${job.p}, d=${job.d}) at slot t=${t + 1}. Total profit = ${profit}.`, 'schedule');
        break;
      }
    }
    if (!assigned) {
      snap(i, `Skip ${job.id} (profit ${job.p}) — all slots ≤ ${job.d} are occupied.`, 'skip');
    }
  }

  snap(undefined, `Job Sequencing complete! Schedule [${slots.map((s) => s ?? '-').join(', ')}], Max Profit = ${profit}.`, 'done');
  return frames;
}
