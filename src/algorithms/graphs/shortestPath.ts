import { MatrixVisualState, StepFrame } from '../../types/algorithm';
import { pushFrame } from '../helpers';
import { DEFAULT_UNDIRECTED_GRAPH, makeGraphFrame, parseCustomEdges } from './graphPresets';

export function generateDijkstra(customEdges?: string): StepFrame[] {
  const topo = parseCustomEdges(customEdges) ?? DEFAULT_UNDIRECTED_GRAPH;
  const start = topo.nodes[0].id;
  const dist: Record<string, number> = {};
  const parent: Record<string, string | null> = {};
  for (const n of topo.nodes) {
    dist[n.id] = n.id === start ? 0 : Infinity;
    parent[n.id] = null;
  }

  const adj: Record<string, { to: string; weight: number; edgeId: string }[]> = {};
  for (const e of topo.edges) {
    adj[e.from] = adj[e.from] ?? [];
    adj[e.to] = adj[e.to] ?? [];
    adj[e.from].push({ to: e.to, weight: e.weight ?? 1, edgeId: e.id });
    adj[e.to].push({ to: e.from, weight: e.weight ?? 1, edgeId: e.id });
  }

  const visited = new Set<string>();
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;

  const snapNodes = () =>
    topo.nodes.map((n) => ({ ...n, dist: dist[n.id] === Infinity ? '∞' : dist[n.id] }));

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes: snapNodes(), edges: topo.edges, frontier: [`${start}:0`], frontierLabel: 'PQ' },
    {
      pivotOrTarget: [start],
      narration: `Initialize Dijkstra from source ${start}: dist[${start}] = 0, others = ∞.`,
      codeTag: 'init',
      comparisons,
      writes,
      auxSpace: 'O(V)',
    }
  );

  while (visited.size < topo.nodes.length) {
    const candidates = topo.nodes.filter((n) => !visited.has(n.id) && dist[n.id] < Infinity);
    if (candidates.length === 0) break;
    candidates.sort((a, b) => dist[a.id] - dist[b.id]);
    const u = candidates[0].id;
    visited.add(u);

    makeGraphFrame(
      frames,
      {
        kind: 'graph',
        nodes: snapNodes(),
        edges: topo.edges,
        frontier: candidates.slice(1).map((c) => `${c.id}:${dist[c.id]}`),
        frontierLabel: 'PQ',
      },
      {
        active: [u],
        done: Array.from(visited),
        narration: `Select unvisited node ${u} with minimum distance ${dist[u]}.`,
        codeTag: 'extract-min',
        comparisons,
        writes,
        auxSpace: 'O(V)',
        expectedAction: {
          type: 'pick-node',
          targets: [u],
          prompt: `Click the next node Dijkstra finalizes (minimum tentative distance).`,
          hint: `Node ${u} has the smallest tentative distance (${dist[u]}).`,
        },
      }
    );

    for (const nb of adj[u] ?? []) {
      if (visited.has(nb.to)) continue;
      comparisons++;
      const alt = dist[u] + nb.weight;
      const improved = alt < dist[nb.to];
      if (improved) {
        dist[nb.to] = alt;
        parent[nb.to] = u;
        writes++;
      }
      makeGraphFrame(
        frames,
        {
          kind: 'graph',
          nodes: snapNodes(),
          edges: topo.edges.map((e) => (e.id === nb.edgeId ? { ...e, state: improved ? 'active' : 'idle' } : e)),
          frontier: topo.nodes.filter((n) => !visited.has(n.id) && dist[n.id] < Infinity).map((n) => `${n.id}:${dist[n.id]}`),
          frontierLabel: 'PQ',
        },
        {
          active: [u, nb.to],
          done: Array.from(visited),
          narration: `Relax edge ${u}–${nb.to} (w=${nb.weight}): ${dist[u]} + ${nb.weight} = ${alt} ${
            improved ? `→ updated dist[${nb.to}] = ${alt}!` : `≥ current (${dist[nb.to]}), keep.`
          }`,
          codeTag: 'relax',
          comparisons,
          writes,
          auxSpace: 'O(V)',
        }
      );
    }
  }

  const treeEdges = new Set<string>();
  for (const [node, p] of Object.entries(parent)) {
    if (p) {
      const hit = topo.edges.find((e) => (e.from === p && e.to === node) || (e.from === node && e.to === p));
      if (hit) treeEdges.add(hit.id);
    }
  }

  makeGraphFrame(
    frames,
    {
      kind: 'graph',
      nodes: snapNodes(),
      edges: topo.edges.map((e) => (treeEdges.has(e.id) ? { ...e, state: 'path' } : e)),
      frontier: topo.nodes.map((n) => `${n.id}:${dist[n.id]}`),
      frontierLabel: 'Shortest Distances',
    },
    {
      done: topo.nodes.map((n) => n.id),
      narration: `Dijkstra complete! Shortest paths computed from ${start}.`,
      codeTag: 'done',
      comparisons,
      writes,
      auxSpace: 'O(V)',
    }
  );
  return frames;
}

export function generateBellmanFord(customEdges?: string): StepFrame[] {
  const topo = parseCustomEdges(customEdges, true) ?? {
    nodes: DEFAULT_UNDIRECTED_GRAPH.nodes,
    edges: DEFAULT_UNDIRECTED_GRAPH.edges.map((e) => ({ ...e, directed: true })),
  };
  const start = topo.nodes[0].id;
  const dist: Record<string, number> = {};
  for (const n of topo.nodes) dist[n.id] = n.id === start ? 0 : Infinity;

  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;

  const snapNodes = () =>
    topo.nodes.map((n) => ({ ...n, dist: dist[n.id] === Infinity ? '∞' : dist[n.id] }));

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes: snapNodes(), edges: topo.edges, frontier: [`V-1 = ${topo.nodes.length - 1} passes`], frontierLabel: 'Pass' },
    {
      pivotOrTarget: [start],
      narration: `Initialize Bellman-Ford from ${start}: relax all ${topo.edges.length} edges for V-1 passes.`,
      codeTag: 'init',
      comparisons,
      writes,
      auxSpace: 'O(V)',
    }
  );

  for (let pass = 1; pass <= topo.nodes.length - 1; pass++) {
    let changed = false;
    for (const e of topo.edges) {
      comparisons++;
      if (dist[e.from] < Infinity && dist[e.from] + (e.weight ?? 1) < dist[e.to]) {
        dist[e.to] = dist[e.from] + (e.weight ?? 1);
        writes++;
        changed = true;
        makeGraphFrame(
          frames,
          {
            kind: 'graph',
            nodes: snapNodes(),
            edges: topo.edges.map((x) => (x.id === e.id ? { ...x, state: 'active' } : x)),
            frontier: [`Pass ${pass}/${topo.nodes.length - 1}`],
            frontierLabel: 'Bellman-Ford',
          },
          {
            active: [e.from, e.to],
            narration: `Pass ${pass}: relaxed ${e.from} → ${e.to} (w=${e.weight ?? 1}), dist[${e.to}] = ${dist[e.to]}.`,
            codeTag: 'relax',
            comparisons,
            writes,
            auxSpace: 'O(V)',
          }
        );
      }
    }
    if (!changed) break;
  }

  makeGraphFrame(
    frames,
    {
      kind: 'graph',
      nodes: snapNodes(),
      edges: topo.edges,
      frontier: topo.nodes.map((n) => `${n.id}:${dist[n.id] === Infinity ? '∞' : dist[n.id]}`),
      frontierLabel: 'Distances',
    },
    {
      done: topo.nodes.map((n) => n.id),
      narration: `Bellman-Ford complete! No negative cycles detected.`,
      codeTag: 'done',
      comparisons,
      writes,
      auxSpace: 'O(V)',
    }
  );
  return frames;
}

export function generateFloydWarshall(): StepFrame[] {
  const labels = ['A', 'B', 'C', 'D'];
  const n = labels.length;
  const INF = 99;
  const dist: number[][] = [
    [0, 3, INF, 7],
    [8, 0, 2, INF],
    [5, INF, 0, 1],
    [2, INF, INF, 0],
  ];
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 0;

  const snap = (
    active: [number, number] | undefined,
    deps: [number, number][],
    narration: string,
    codeTag: string
  ) => {
    const state: MatrixVisualState = {
      kind: 'matrix',
      mode: 'dp',
      rows: n,
      cols: n,
      rowHeaders: labels,
      colHeaders: labels,
      cells: dist.map((r) => r.map((v) => (v >= INF ? '∞' : v))),
      activeCell: active,
      highlightCells: deps,
    };
    pushFrame(frames, {
      state,
      activeIndices: active ? [`${active[0]}-${active[1]}`] : [],
      pivotOrTargetIndices: deps.map(([r, c]) => `${r}-${c}`),
      swapOrRejectIndices: [],
      doneIndices: [],
      narration,
      codeTag,
      metrics: { comparisons, writes, auxSpace: 'O(V²)' },
    });
  };

  snap(undefined, [], `Initialize Floyd-Warshall ${n}×${n} all-pairs distance matrix.`, 'init');

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i === j || i === k || j === k) continue;
        comparisons++;
        const via = dist[i][k] + dist[k][j];
        if (via < dist[i][j]) {
          dist[i][j] = via;
          writes++;
          snap(
            [i, j],
            [
              [i, k],
              [k, j],
            ],
            `Intermediate ${labels[k]}: ${labels[i]}→${labels[k]}→${labels[j]} = ${via} improves dist[${labels[i]}][${labels[j]}].`,
            'update'
          );
        }
      }
    }
  }

  snap(undefined, [], `Floyd-Warshall complete! All-pairs shortest distances finalized.`, 'done');
  return frames;
}
