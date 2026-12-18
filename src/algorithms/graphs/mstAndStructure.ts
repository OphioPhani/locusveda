import { StepFrame } from '../../types/algorithm';
import {
  DEFAULT_DAG_GRAPH,
  DEFAULT_FLOW_GRAPH,
  DEFAULT_SCC_GRAPH,
  DEFAULT_UNDIRECTED_GRAPH,
  makeGraphFrame,
  parseCustomEdges,
} from './graphPresets';

export function generatePrimsMST(customEdges?: string): StepFrame[] {
  const topo = parseCustomEdges(customEdges) ?? DEFAULT_UNDIRECTED_GRAPH;
  const start = topo.nodes[0].id;
  const inMST = new Set<string>([start]);
  const mstEdges = new Set<string>();
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let totalWeight = 0;

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes: topo.nodes, edges: topo.edges, frontier: [`MST Weight: 0`], frontierLabel: 'Prim' },
    {
      done: [start],
      narration: `Initialize Prim's MST starting from node ${start}.`,
      codeTag: 'init',
      comparisons,
      writes: 0,
      auxSpace: 'O(V)',
    }
  );

  while (inMST.size < topo.nodes.length) {
    const crossing = topo.edges.filter(
      (e) => (inMST.has(e.from) && !inMST.has(e.to)) || (inMST.has(e.to) && !inMST.has(e.from))
    );
    if (crossing.length === 0) break;
    crossing.sort((a, b) => (a.weight ?? 1) - (b.weight ?? 1));
    comparisons += crossing.length;
    const best = crossing[0];
    const nextNode = inMST.has(best.from) ? best.to : best.from;

    makeGraphFrame(
      frames,
      {
        kind: 'graph',
        nodes: topo.nodes,
        edges: topo.edges.map((e) =>
          mstEdges.has(e.id) ? { ...e, state: 'mst' } : e.id === best.id ? { ...e, state: 'active' } : e
        ),
        frontier: [`Best edge: ${best.from}-${best.to} (${best.weight ?? 1})`],
        frontierLabel: 'Cut Edge',
      },
      {
        active: [nextNode],
        done: Array.from(inMST),
        narration: `Minimum crossing edge is ${best.from}–${best.to} (weight ${best.weight ?? 1}) → add node ${nextNode} to MST.`,
        codeTag: 'pick-edge',
        comparisons,
        writes: mstEdges.size,
        auxSpace: 'O(V)',
        expectedAction: {
          type: 'pick-node',
          targets: [nextNode],
          prompt: `Click the next node added to the MST by Prim's minimum crossing edge.`,
          hint: `Minimum edge from MST cut connects to ${nextNode} with weight ${best.weight ?? 1}.`,
        },
      }
    );

    inMST.add(nextNode);
    mstEdges.add(best.id);
    totalWeight += best.weight ?? 1;
  }

  makeGraphFrame(
    frames,
    {
      kind: 'graph',
      nodes: topo.nodes,
      edges: topo.edges.map((e) => (mstEdges.has(e.id) ? { ...e, state: 'mst' } : e)),
      frontier: [`Total MST Weight = ${totalWeight}`],
      frontierLabel: 'Prim Complete',
    },
    {
      done: Array.from(inMST),
      narration: `Prim's MST complete! Total weight = ${totalWeight}.`,
      codeTag: 'done',
      comparisons,
      writes: mstEdges.size,
      auxSpace: 'O(V)',
    }
  );
  return frames;
}

export function generateKruskalsMST(customEdges?: string): StepFrame[] {
  const topo = parseCustomEdges(customEdges) ?? DEFAULT_UNDIRECTED_GRAPH;
  const sortedEdges = [...topo.edges].sort((a, b) => (a.weight ?? 1) - (b.weight ?? 1));
  const parent: Record<string, string> = {};
  for (const n of topo.nodes) parent[n.id] = n.id;

  const find = (x: string): string => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  const mstEdges = new Set<string>();
  const rejectedEdges = new Set<string>();
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let totalWeight = 0;

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes: topo.nodes, edges: topo.edges, frontier: [`Edges sorted by weight`], frontierLabel: 'Kruskal DSU' },
    {
      narration: `Initialize Kruskal's MST: sort all ${sortedEdges.length} edges ascending by weight.`,
      codeTag: 'init',
      comparisons,
      writes: 0,
      auxSpace: 'O(V)',
    }
  );

  for (const e of sortedEdges) {
    comparisons++;
    const ru = find(e.from);
    const rv = find(e.to);
    const sameSet = ru === rv;

    if (!sameSet) {
      parent[ru] = rv;
      mstEdges.add(e.id);
      totalWeight += e.weight ?? 1;
    } else {
      rejectedEdges.add(e.id);
    }

    makeGraphFrame(
      frames,
      {
        kind: 'graph',
        nodes: topo.nodes,
        edges: topo.edges.map((x) =>
          mstEdges.has(x.id)
            ? { ...x, state: 'mst' }
            : rejectedEdges.has(x.id)
              ? { ...x, state: 'reject' }
              : x.id === e.id
                ? { ...x, state: 'active' }
                : x
        ),
        frontier: [`Total Weight: ${totalWeight}`],
        frontierLabel: 'Kruskal',
      },
      {
        active: !sameSet ? [e.from, e.to] : [],
        swapOrReject: sameSet ? [e.from, e.to] : [],
        narration: `Edge ${e.from}–${e.to} (w=${e.weight ?? 1}): ${
          sameSet ? `cycle detected (find(${e.from}) == find(${e.to})) → REJECT` : `disjoint sets → UNION & add to MST`
        }.`,
        codeTag: sameSet ? 'reject' : 'union',
        comparisons,
        writes: mstEdges.size,
        auxSpace: 'O(V)',
      }
    );

    if (mstEdges.size === topo.nodes.length - 1) break;
  }

  makeGraphFrame(
    frames,
    {
      kind: 'graph',
      nodes: topo.nodes,
      edges: topo.edges.map((x) => (mstEdges.has(x.id) ? { ...x, state: 'mst' } : x)),
      frontier: [`MST Weight = ${totalWeight}`],
      frontierLabel: 'Done',
    },
    {
      done: topo.nodes.map((n) => n.id),
      narration: `Kruskal's MST complete! Total weight = ${totalWeight}.`,
      codeTag: 'done',
      comparisons,
      writes: mstEdges.size,
      auxSpace: 'O(V)',
    }
  );
  return frames;
}

export function generateTopologicalSort(customEdges?: string): StepFrame[] {
  const topo = parseCustomEdges(customEdges, true) ?? DEFAULT_DAG_GRAPH;
  const indeg: Record<string, number> = {};
  const adj: Record<string, string[]> = {};
  for (const n of topo.nodes) {
    indeg[n.id] = 0;
    adj[n.id] = [];
  }
  for (const e of topo.edges) {
    indeg[e.to] = (indeg[e.to] ?? 0) + 1;
    adj[e.from].push(e.to);
  }

  const queue = topo.nodes.filter((n) => indeg[n.id] === 0).map((n) => n.id);
  const order: string[] = [];
  const frames: StepFrame[] = [];
  let comparisons = 0;

  const snapNodes = () => topo.nodes.map((n) => ({ ...n, dist: `in=${indeg[n.id]}` }));

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes: snapNodes(), edges: topo.edges, frontier: [...queue], frontierLabel: "Kahn's Queue (in=0)" },
    {
      pivotOrTarget: [...queue],
      narration: `Kahn's Topological Sort: initial zero-indegree nodes = [${queue.join(', ')}].`,
      codeTag: 'init',
      comparisons,
      writes: 0,
      auxSpace: 'O(V)',
    }
  );

  while (queue.length > 0) {
    const u = queue.shift()!;
    order.push(u);
    comparisons++;
    makeGraphFrame(
      frames,
      { kind: 'graph', nodes: snapNodes(), edges: topo.edges, frontier: [...queue], frontierLabel: "Kahn's Queue" },
      {
        active: [u],
        done: [...order],
        narration: `Pop ${u} (indegree 0) → append to topological order: [${order.join(', ')}].`,
        codeTag: 'pop',
        comparisons,
        writes: order.length,
        auxSpace: 'O(V)',
        expectedAction: {
          type: 'pick-node',
          targets: [u],
          prompt: `Click the next zero-indegree node popped in Kahn's algorithm.`,
          hint: `Node ${u} is at the front of the zero-indegree queue.`,
        },
      }
    );

    for (const v of adj[u]) {
      indeg[v]--;
      if (indeg[v] === 0) queue.push(v);
    }
  }

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes: snapNodes(), edges: topo.edges, frontier: order, frontierLabel: 'Topo Order' },
    {
      done: [...order],
      narration: `Topological Sort complete: ${order.join(' → ')}.`,
      codeTag: 'done',
      comparisons,
      writes: order.length,
      auxSpace: 'O(V)',
    }
  );
  return frames;
}

export function generateSCC(customEdges?: string): StepFrame[] {
  const topo = parseCustomEdges(customEdges, true) ?? DEFAULT_SCC_GRAPH;
  const adj: Record<string, string[]> = {};
  const revAdj: Record<string, string[]> = {};
  for (const n of topo.nodes) {
    adj[n.id] = [];
    revAdj[n.id] = [];
  }
  for (const e of topo.edges) {
    adj[e.from].push(e.to);
    revAdj[e.to].push(e.from);
  }

  const visited = new Set<string>();
  const finishStack: string[] = [];
  const frames: StepFrame[] = [];
  let comparisons = 0;

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes: topo.nodes, edges: topo.edges, frontier: [], frontierLabel: 'Kosaraju Pass 1' },
    {
      narration: `Kosaraju's SCC: Pass 1 runs DFS to record finish-time stack.`,
      codeTag: 'pass1',
      comparisons,
      writes: 0,
      auxSpace: 'O(V)',
    }
  );

  function dfs1(u: string) {
    visited.add(u);
    for (const v of adj[u]) {
      comparisons++;
      if (!visited.has(v)) dfs1(v);
    }
    finishStack.push(u);
    makeGraphFrame(
      frames,
      { kind: 'graph', nodes: topo.nodes, edges: topo.edges, frontier: [...finishStack], frontierLabel: 'Finish Stack' },
      {
        active: [u],
        narration: `Pass 1: finished ${u}, push to stack → [${finishStack.join(', ')}].`,
        codeTag: 'pass1',
        comparisons,
        writes: finishStack.length,
        auxSpace: 'O(V)',
      }
    );
  }
  for (const n of topo.nodes) if (!visited.has(n.id)) dfs1(n.id);

  visited.clear();
  const sccs: string[][] = [];
  const colorMap: Record<string, number> = {};

  while (finishStack.length > 0) {
    const root = finishStack.pop()!;
    if (visited.has(root)) continue;
    const comp: string[] = [];
    const dfs2 = (u: string) => {
      visited.add(u);
      comp.push(u);
      colorMap[u] = sccs.length + 1;
      for (const v of revAdj[u]) {
        comparisons++;
        if (!visited.has(v)) dfs2(v);
      }
    };
    dfs2(root);
    sccs.push(comp);
    makeGraphFrame(
      frames,
      {
        kind: 'graph',
        nodes: topo.nodes.map((n) => ({ ...n, dist: colorMap[n.id] ? `SCC#${colorMap[n.id]}` : undefined })),
        edges: topo.edges,
        frontier: sccs.map((c) => `{${c.join(',')}}`),
        frontierLabel: 'Components',
      },
      {
        done: comp,
        narration: `Pass 2 (transposed graph): discovered SCC #${sccs.length} = {${comp.join(', ')}}.`,
        codeTag: 'pass2',
        comparisons,
        writes: sccs.length,
        auxSpace: 'O(V)',
      }
    );
  }

  return frames;
}

export function generateFordFulkerson(): StepFrame[] {
  const topo = DEFAULT_FLOW_GRAPH;
  const edges = topo.edges.map((e) => ({ ...e, flow: 0, state: 'idle' as const }));
  const frames: StepFrame[] = [];
  let maxFlow = 0;
  let comparisons = 0;

  const findPath = (): { path: string[]; edgeIds: string[]; bottleneck: number } | null => {
    const parent: Record<string, { prev: string; edgeIdx: number; forward: boolean } | null> = { S: null };
    const q = ['S'];
    const seen = new Set(['S']);
    while (q.length > 0) {
      const u = q.shift()!;
      if (u === 'T') break;
      for (let i = 0; i < edges.length; i++) {
        comparisons++;
        const e = edges[i];
        if (e.from === u && !seen.has(e.to) && (e.capacity ?? 0) - (e.flow ?? 0) > 0) {
          seen.add(e.to);
          parent[e.to] = { prev: u, edgeIdx: i, forward: true };
          q.push(e.to);
        }
      }
    }
    if (!seen.has('T')) return null;
    let bottleneck = Infinity;
    const path: string[] = ['T'];
    const edgeIds: string[] = [];
    let cur = 'T';
    while (cur !== 'S') {
      const p = parent[cur]!;
      const e = edges[p.edgeIdx];
      bottleneck = Math.min(bottleneck, (e.capacity ?? 0) - (e.flow ?? 0));
      edgeIds.push(e.id);
      path.unshift(p.prev);
      cur = p.prev;
    }
    return { path, edgeIds, bottleneck };
  };

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes: topo.nodes, edges, frontier: [`Max Flow = 0`], frontierLabel: 'Ford-Fulkerson' },
    {
      pivotOrTarget: ['S', 'T'],
      narration: `Initialize Ford-Fulkerson Max Flow from source S to sink T.`,
      codeTag: 'init',
      comparisons,
      writes: 0,
      auxSpace: 'O(V + E)',
    }
  );

  while (true) {
    const aug = findPath();
    if (!aug) break;
    for (const e of edges) {
      if (aug.edgeIds.includes(e.id)) {
        e.flow = (e.flow ?? 0) + aug.bottleneck;
      }
    }
    maxFlow += aug.bottleneck;
    makeGraphFrame(
      frames,
      {
        kind: 'graph',
        nodes: topo.nodes,
        edges: edges.map((e) => (aug.edgeIds.includes(e.id) ? { ...e, state: 'path' } : e)),
        frontier: [`Path: ${aug.path.join('→')}`, `Total Flow = ${maxFlow}`],
        frontierLabel: 'Augmenting Path',
      },
      {
        done: aug.path,
        narration: `Augmenting path ${aug.path.join(' → ')} with bottleneck +${aug.bottleneck} → total flow = ${maxFlow}.`,
        codeTag: 'augment',
        comparisons,
        writes: maxFlow,
        auxSpace: 'O(V + E)',
      }
    );
  }

  makeGraphFrame(
    frames,
    {
      kind: 'graph',
      nodes: topo.nodes,
      edges,
      frontier: [`Max Flow = ${maxFlow}`],
      frontierLabel: 'Complete',
    },
    {
      done: ['S', 'T'],
      narration: `No augmenting paths remain. Maximum Flow from S to T = ${maxFlow}!`,
      codeTag: 'done',
      comparisons,
      writes: maxFlow,
      auxSpace: 'O(V + E)',
    }
  );
  return frames;
}
