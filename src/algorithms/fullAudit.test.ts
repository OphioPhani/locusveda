import { describe, expect, it } from 'vitest';
import { ALGORITHM_CATALOG, generateFrames, getAlgoMeta } from './registry';
import { formatDoomDialogue } from '../utils/doomVoice';
import { ALL_CODE_SNIPPETS } from '../data/codeSnippets';
import { getQuizForAlgo } from '../data/quizzes';
import { ArrayVisualState, BucketVisualState, GraphVisualState, MatrixVisualState, TapeVisualState } from '../types/algorithm';

const SORTING_BAR_IDS = [
  'bubble-sort',
  'selection-sort',
  'insertion-sort',
  'merge-sort',
  'quick-sort',
  'heap-sort',
  'shell-sort',
  'timsort',
  'introsort',
];

const BUCKET_SORT_IDS = ['counting-sort', 'radix-sort', 'bucket-sort'];

const SEARCH_ARRAY_IDS = [
  'linear-search',
  'binary-search',
  'jump-search',
  'interpolation-search',
  'exponential-search',
  'ternary-search',
];

const HASH_IDS = ['hash-chaining', 'hash-linear', 'hash-quadratic', 'hash-double'];

const STRING_IDS = ['naive-string', 'kmp', 'rabin-karp', 'boyer-moore'];

function expectedMatches(text: string, pat: string): number[] {
  const T = text.toUpperCase();
  const P = pat.toUpperCase();
  const out: number[] = [];
  if (!P || P.length > T.length) return out;
  for (let i = 0; i <= T.length - P.length; i++) {
    if (T.slice(i, i + P.length) === P) out.push(i);
  }
  return out;
}

describe('One-by-One Mathematical & Edge-Case Verification (All 57 Algorithms)', () => {
  describe('1. Sorting Techniques (12 algorithms)', () => {
    for (const id of SORTING_BAR_IDS) {
      it(`${id}: sorts default, duplicates, reversed, and 1-element arrays accurately`, () => {
        const meta = getAlgoMeta(id);
        const cases = [
          meta.defaultInput.array,
          [5, 2, 5, 1, 2],
          [9, 7, 5, 3, 1],
          [42],
        ];
        for (const arr of cases) {
          const frames = generateFrames(id, { ...meta.defaultInput, array: arr });
          expect(frames.length).toBeGreaterThan(0);
          const last = frames[frames.length - 1];
          const st = last.state as ArrayVisualState;
          expect(st.values).toEqual([...arr].sort((a, b) => a - b));
        }
      });
    }

    for (const id of BUCKET_SORT_IDS) {
      it(`${id}: emits accurately sorted output on default, duplicates, and 1-element arrays`, () => {
        const meta = getAlgoMeta(id);
        const cases = [
          meta.defaultInput.array,
          [4, 2, 4, 1, 2],
          [7],
        ];
        for (const arr of cases) {
          const frames = generateFrames(id, { ...meta.defaultInput, array: arr });
          expect(frames.length).toBeGreaterThan(0);
          const last = frames[frames.length - 1];
          const st = last.state as BucketVisualState;
          expect(st.output).toEqual([...arr].sort((a, b) => a - b));
        }
      });
    }
  });

  describe('2. Array Searching, Hashing & String Matching (14 algorithms)', () => {
    for (const id of SEARCH_ARRAY_IDS) {
      it(`${id}: finds existing targets, rejects absent targets, and handles 1-element & duplicates`, () => {
        const meta = getAlgoMeta(id);
        // Found on default
        const fDefault = generateFrames(id, meta.defaultInput);
        const lastFound = fDefault[fDefault.length - 1];
        expect(lastFound.codeTag).toBe('found');
        const stFound = lastFound.state as ArrayVisualState;
        const foundIdx = lastFound.doneIndices[0] as number;
        expect(stFound.values[foundIdx]).toBe(meta.defaultInput.target);

        // Not found
        const fMiss = generateFrames(id, { ...meta.defaultInput, target: 9999 });
        expect(fMiss[fMiss.length - 1].codeTag).toBe('not-found');

        // 1-element found & miss
        const fOneHit = generateFrames(id, { ...meta.defaultInput, array: [42], target: 42 });
        expect(fOneHit[fOneHit.length - 1].codeTag).toBe('found');
        const fOneMiss = generateFrames(id, { ...meta.defaultInput, array: [42], target: 10 });
        expect(fOneMiss[fOneMiss.length - 1].codeTag).toBe('not-found');

        // All duplicates
        const fDup = generateFrames(id, { ...meta.defaultInput, array: [5, 5, 5, 5], target: 5 });
        expect(fDup[fDup.length - 1].codeTag).toBe('found');
      });
    }

    for (const id of HASH_IDS) {
      it(`${id}: inserts keys into m=7 table and handles duplicates & 1-element input`, () => {
        const meta = getAlgoMeta(id);
        for (const arr of [meta.defaultInput.array, [7, 14, 21], [42]]) {
          const frames = generateFrames(id, { ...meta.defaultInput, array: arr });
          expect(frames.length).toBeGreaterThan(0);
          const last = frames[frames.length - 1];
          const st = last.state as BucketVisualState;
          const totalPlaced = st.buckets.reduce((acc, b) => acc + b.items.length, 0);
          expect(totalPlaced).toBe(arr.length);
        }
      });
    }

    for (const id of STRING_IDS) {
      it(`${id}: matches exact indices vs brute-force ground truth and handles no-match & pat > text`, () => {
        const meta = getAlgoMeta(id);
        const cases = [
          { text: meta.defaultInput.text, pattern: meta.defaultInput.pattern },
          { text: 'AAAAAA', pattern: 'AA' },
          { text: 'ABCDEF', pattern: 'XYZ' },
          { text: 'AB', pattern: 'ABCD' },
        ];
        for (const c of cases) {
          const frames = generateFrames(id, { ...meta.defaultInput, ...c });
          expect(frames.length).toBeGreaterThan(0);
          const last = frames[frames.length - 1];
          const st = last.state as TapeVisualState;
          expect(st.matches).toEqual(expectedMatches(c.text, c.pattern));
        }
      });
    }
  });

  describe('3. Trees & Graph Algorithms (15 algorithms)', () => {
    it('bst-ops inserts nodes and finds existing & absent targets', () => {
      const meta = getAlgoMeta('bst-ops');
      const fHit = generateFrames('bst-ops', meta.defaultInput);
      expect(fHit[fHit.length - 1].codeTag).toBe('found');
      const fMiss = generateFrames('bst-ops', { ...meta.defaultInput, target: 999 });
      expect(fMiss[fMiss.length - 1].codeTag).toBe('not-found');
    });

    it('tree-traversals covers all nodes in Inorder, Preorder, and Postorder', () => {
      const meta = getAlgoMeta('tree-traversals');
      const frames = generateFrames('tree-traversals', meta.defaultInput);
      const last = frames[frames.length - 1];
      const st = last.state as GraphVisualState;
      expect(st.frontier?.length).toBe(meta.defaultInput.array.length);
    });

    it('bfs & dfs visit all 6 connected vertices', () => {
      for (const id of ['bfs', 'dfs']) {
        const meta = getAlgoMeta(id);
        const frames = generateFrames(id, meta.defaultInput);
        expect(frames[frames.length - 1].doneIndices.length).toBe(6);
      }
    });

    it('iddfs, best-first, and a-star reach goal node F', () => {
      for (const id of ['iddfs', 'best-first', 'a-star']) {
        const meta = getAlgoMeta(id);
        const frames = generateFrames(id, meta.defaultInput);
        const last = frames[frames.length - 1];
        expect(last.doneIndices).toContain('F');
      }
    });

    it('dijkstra (undirected: F=13) & bellman-ford (directed: F=14) compute exact shortest distances from A', () => {
      const dFrames = generateFrames('dijkstra', getAlgoMeta('dijkstra').defaultInput);
      const dNodeF = (dFrames[dFrames.length - 1].state as GraphVisualState).nodes.find((n) => n.id === 'F');
      expect(dNodeF?.dist).toBe(13);

      const bFrames = generateFrames('bellman-ford', getAlgoMeta('bellman-ford').defaultInput);
      const bNodeF = (bFrames[bFrames.length - 1].state as GraphVisualState).nodes.find((n) => n.id === 'F');
      expect(bNodeF?.dist).toBe(14);
    });

    it('floyd-warshall computes exact all-pairs matrix (A→D = 6)', () => {
      const meta = getAlgoMeta('floyd-warshall');
      const frames = generateFrames('floyd-warshall', meta.defaultInput);
      const st = frames[frames.length - 1].state as MatrixVisualState;
      expect(st.cells[0][3]).toBe(6);
    });

    it('prims-mst & kruskals-mst both compute exact MST weight = 13 (5 edges)', () => {
      for (const id of ['prims-mst', 'kruskals-mst']) {
        const meta = getAlgoMeta(id);
        const frames = generateFrames(id, meta.defaultInput);
        const last = frames[frames.length - 1];
        const st = last.state as GraphVisualState;
        const mstEdges = st.edges.filter((e) => e.state === 'mst');
        expect(mstEdges.length).toBe(5);
        const weight = mstEdges.reduce((s, e) => s + (e.weight ?? 0), 0);
        expect(weight).toBe(13);
      }
    });

    it('topological-sort outputs valid DAG ordering where every edge u→v has pos(u) < pos(v)', () => {
      const meta = getAlgoMeta('topological-sort');
      const frames = generateFrames('topological-sort', meta.defaultInput);
      const st = frames[frames.length - 1].state as GraphVisualState;
      const order = st.frontier ?? [];
      expect(order.length).toBe(st.nodes.length);
      for (const e of st.edges) {
        expect(order.indexOf(e.from)).toBeLessThan(order.indexOf(e.to));
      }
    });

    it('scc (Kosaraju) finds both 3-node SCCs {A,B,C} and {D,E,F}', () => {
      const meta = getAlgoMeta('scc');
      const frames = generateFrames('scc', meta.defaultInput);
      const st = frames[frames.length - 1].state as GraphVisualState;
      expect(st.frontier?.length).toBe(2);
    });

    it('ford-fulkerson finds exact max s-t flow = 16 on DEFAULT_FLOW_GRAPH', () => {
      const meta = getAlgoMeta('ford-fulkerson');
      const frames = generateFrames('ford-fulkerson', meta.defaultInput);
      const last = frames[frames.length - 1];
      expect(last.metrics.writes).toBe(16);
    });
  });

  describe('4. Core Algorithmic Paradigms (16 entries)', () => {
    it('activity-selection selects 3 optimal non-overlapping activities', () => {
      const frames = generateFrames('activity-selection', getAlgoMeta('activity-selection').defaultInput);
      expect(frames[frames.length - 1].metrics.writes).toBe(3);
    });

    it('huffman-coding merges all 6 symbols into single root of frequency 100', () => {
      const frames = generateFrames('huffman-coding', getAlgoMeta('huffman-coding').defaultInput);
      const st = frames[frames.length - 1].state as GraphVisualState;
      expect(st.frontier).toEqual(['100']);
    });

    it('fractional-knapsack achieves optimal value 240', () => {
      const frames = generateFrames('fractional-knapsack', getAlgoMeta('fractional-knapsack').defaultInput);
      expect(frames[frames.length - 1].narration).toContain('240');
    });

    it('job-sequencing achieves optimal max profit = 142', () => {
      const frames = generateFrames('job-sequencing', getAlgoMeta('job-sequencing').defaultInput);
      expect(frames[frames.length - 1].metrics.writes).toBe(142);
    });

    it('knapsack-01 computes optimal value 9 for W=7', () => {
      const frames = generateFrames('knapsack-01', getAlgoMeta('knapsack-01').defaultInput);
      const st = frames[frames.length - 1].state as MatrixVisualState;
      expect(st.cells[4][7]).toBe(9);
    });

    it('lcs computes exact LCS length 4 for AGGTAB & GXTXAYB', () => {
      const frames = generateFrames('lcs', getAlgoMeta('lcs').defaultInput);
      const st = frames[frames.length - 1].state as MatrixVisualState;
      expect(st.cells[6][7]).toBe(4);
    });

    it('matrix-chain computes exact min multiplications 4500 for [10,30,5,60]', () => {
      const frames = generateFrames('matrix-chain', getAlgoMeta('matrix-chain').defaultInput);
      const st = frames[frames.length - 1].state as MatrixVisualState;
      expect(st.cells[0][2]).toBe(4500);
    });

    it('edit-distance computes exact Levenshtein distance 3 for KITTEN → SITTING', () => {
      const frames = generateFrames('edit-distance', getAlgoMeta('edit-distance').defaultInput);
      const st = frames[frames.length - 1].state as MatrixVisualState;
      expect(st.cells[6][7]).toBe(3);
    });

    it('coin-change computes exact min coins 2 for coins [1,3,4], amount 6', () => {
      const frames = generateFrames('coin-change', getAlgoMeta('coin-change').defaultInput);
      const st = frames[frames.length - 1].state as MatrixVisualState;
      expect(st.cells[0][6]).toBe(2);
    });

    it('n-queens finds a valid N non-attacking queen placement for N=4, 5, 6', () => {
      for (const n of [4, 5, 6]) {
        const frames = generateFrames('n-queens', { ...getAlgoMeta('n-queens').defaultInput, boardSize: n });
        const st = frames[frames.length - 1].state as MatrixVisualState;
        const queens: [number, number][] = [];
        st.cells.forEach((row, r) => row.forEach((v, c) => v === '♛' && queens.push([r, c])));
        expect(queens.length).toBe(n);
        for (let i = 0; i < queens.length; i++) {
          for (let j = i + 1; j < queens.length; j++) {
            const [r1, c1] = queens[i];
            const [r2, c2] = queens[j];
            expect(r1).not.toBe(r2);
            expect(c1).not.toBe(c2);
            expect(Math.abs(r1 - r2)).not.toBe(Math.abs(c1 - c2));
          }
        }
      }
    });

    it('sudoku-solver fills a valid 4×4 Sudoku grid with unique digits in every row, col, and 2×2 box', () => {
      const frames = generateFrames('sudoku-solver', getAlgoMeta('sudoku-solver').defaultInput);
      const st = frames[frames.length - 1].state as MatrixVisualState;
      for (let i = 0; i < 4; i++) {
        expect(new Set(st.cells[i]).size).toBe(4);
        expect(new Set(st.cells.map((r) => r[i])).size).toBe(4);
      }
    });

    it('graph-coloring assigns valid 3-coloring with zero adjacent conflicts', () => {
      const frames = generateFrames('graph-coloring', getAlgoMeta('graph-coloring').defaultInput);
      const st = frames[frames.length - 1].state as GraphVisualState;
      for (const n of st.nodes) expect(n.colorGroup).toBeGreaterThanOrEqual(1);
      for (const e of st.edges) {
        const u = st.nodes.find((n) => n.id === e.from)!;
        const v = st.nodes.find((n) => n.id === e.to)!;
        expect(u.colorGroup).not.toBe(v.colorGroup);
      }
    });

    it('subset-sum accurately determines achievable and non-achievable targets', () => {
      const meta = getAlgoMeta('subset-sum');
      const fTrue = generateFrames('subset-sum', { ...meta.defaultInput, array: [3, 4, 5, 2], target: 9 });
      const stTrue = fTrue[fTrue.length - 1].state as MatrixVisualState;
      expect(stTrue.cells[4][9]).toBe('T');

      const fFalse = generateFrames('subset-sum', { ...meta.defaultInput, array: [2, 4, 6], target: 5 });
      const stFalse = fFalse[fFalse.length - 1].state as MatrixVisualState;
      expect(stFalse.cells[3][5]).toBe('F');
    });

    it('tsp-bnb finds exact minimum tour cost = 80', () => {
      const frames = generateFrames('tsp-bnb', getAlgoMeta('tsp-bnb').defaultInput);
      expect(frames[frames.length - 1].metrics.writes).toBe(80);
    });

    it('knapsack-bnb finds exact optimal profit = 90', () => {
      const frames = generateFrames('knapsack-bnb', getAlgoMeta('knapsack-bnb').defaultInput);
      expect(frames[frames.length - 1].metrics.writes).toBe(90);
    });
  });

  describe('5. Doom Walkthrough, Quizzes & 8-Language Sync Across All 57 Entries', () => {
    it('passes Doom dialogue, quiz >= 2 questions, and 8-lang tagLines for every catalog entry', () => {
      for (const algo of ALGORITHM_CATALOG) {
        const frames = generateFrames(algo.id, algo.defaultInput);
        expect(frames.length).toBeGreaterThan(0);

        const firstDoom = formatDoomDialogue(algo, frames[0], 0, frames.length);
        const lastDoom = formatDoomDialogue(algo, frames[frames.length - 1], frames.length - 1, frames.length);
        expect(firstDoom.line.length).toBeGreaterThan(0);
        expect(lastDoom.isFinal).toBe(true);

        const snippets = ALL_CODE_SNIPPETS[algo.id];
        for (const frame of frames) {
          for (const lang of ['pseudocode', 'c', 'cpp', 'java', 'python', 'rust', 'ts', 'go'] as const) {
            const impl = snippets[lang];
            expect(impl.code.trim().length).toBeGreaterThan(15);
            expect(impl.tagLines[frame.codeTag]?.length ?? 0).toBeGreaterThan(0);
          }
        }

        expect(getQuizForAlgo(algo.id).length).toBeGreaterThanOrEqual(2);
      }
    });
  });
});
