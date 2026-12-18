import { StepFrame } from '../../types/algorithm';
import { DEFAULT_UNDIRECTED_GRAPH, makeGraphFrame, parseCustomEdges } from './graphPresets';

// Helper to build sorted undirected adjacency lists preserving edge ids
function adjOf(edges: { id: string; from: string; to: string; weight?: number }[]) {
  const adj: Record<string, { to: string; weight: number; edgeId: string }[]> = {};
  for (const e of edges) {
    adj[e.from] = adj[e.from] ?? [];
    adj[e.to] = adj[e.to] ?? [];
    adj[e.from].push({ to: e.to, weight: e.weight ?? 1, edgeId: e.id });
    adj[e.to].push({ to: e.from, weight: e.weight ?? 1, edgeId: e.id });
  }
  for (const k of Object.keys(adj)) {
    adj[k].sort((a, b) => a.to.localeCompare(b.to));
  }
  return adj;
}

export function generateBFS(customEdges?: string): StepFrame[] {
  const topo = parseCustomEdges(customEdges) ?? DEFAULT_UNDIRECTED_GRAPH;
  const nodes = topo.nodes.map((n) => ({ ...n }));
  const edges = topo.edges.map((e) => ({ ...e, state: 'idle' as const }));
  const adj = adjOf(edges);
  const start = nodes[0].id;
  const frames: StepFrame[] = [];
  const visited = new Set<string>([start]);
  const done: string[] = [];
  const queue: string[] = [start];
  let comparisons = 0;

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes, edges, frontier: [...queue], frontierLabel: 'Queue' },
    {
      pivotOrTarget: [start],
      narration: `Initialize BFS from start node ${start}. Enqueue ${start}.`,
      codeTag: 'init',
      comparisons,
      writes: 1,
      auxSpace: 'O(V)',
    }
  );

  while (queue.length > 0) {
    const u = queue.shift()!;
    done.push(u);
    makeGraphFrame(
      frames,
      { kind: 'graph', nodes, edges, frontier: [...queue], frontierLabel: 'Queue' },
      {
        active: [u],
        done: [...done],
        narration: `Dequeue ${u} and explore its unvisited neighbors.`,
        codeTag: 'dequeue',
        comparisons,
        writes: done.length,
        auxSpace: 'O(V)',
        expectedAction: {
          type: 'pick-node',
          targets: [u],
          prompt: `Click the next node dequeued by BFS.`,
          hint: `FIFO queue head is ${u}.`,
        },
      }
    );

    for (const nb of adj[u] ?? []) {
      comparisons++;
      if (!visited.has(nb.to)) {
        visited.add(nb.to);
        queue.push(nb.to);
        const edgeStates = edges.map((e) => (e.id === nb.edgeId ? { ...e, state: 'active' as const } : e));
        makeGraphFrame(
          frames,
          { kind: 'graph', nodes, edges: edgeStates, frontier: [...queue], frontierLabel: 'Queue' },
          {
            active: [u, nb.to],
            done: [...done],
            narration: `Discover neighbor ${nb.to} from ${u} → enqueue ${nb.to}.`,
            codeTag: 'enqueue',
            comparisons,
            writes: visited.size,
            auxSpace: 'O(V)',
          }
        );
      }
    }
  }

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes, edges, frontier: [], frontierLabel: 'Visited Order' },
    {
      done: [...done],
      narration: `BFS complete! Traversal order: ${done.join(' → ')}.`,
      codeTag: 'done',
      comparisons,
      writes: done.length,
      auxSpace: 'O(V)',
    }
  );
  return frames;
}

export function generateDFS(customEdges?: string): StepFrame[] {
  const topo = parseCustomEdges(customEdges) ?? DEFAULT_UNDIRECTED_GRAPH;
  const nodes = topo.nodes.map((n) => ({ ...n }));
  const edges = topo.edges.map((e) => ({ ...e, state: 'idle' as const }));
  const adj = adjOf(edges);
  const start = nodes[0].id;
  const frames: StepFrame[] = [];
  const visited = new Set<string>();
  const order: string[] = [];
  let comparisons = 0;

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes, edges, frontier: [start], frontierLabel: 'Stack' },
    {
      pivotOrTarget: [start],
      narration: `Initialize DFS from start node ${start}.`,
      codeTag: 'init',
      comparisons,
      writes: 0,
      auxSpace: 'O(V)',
    }
  );

  function dfs(u: string, stack: string[]) {
    visited.add(u);
    order.push(u);
    makeGraphFrame(
      frames,
      { kind: 'graph', nodes, edges, frontier: [...stack], frontierLabel: 'Call Stack' },
      {
        active: [u],
        done: [...order],
        narration: `Visit node ${u} (depth ${stack.length}). Order so far: ${order.join(' → ')}.`,
        codeTag: 'visit',
        comparisons,
        writes: order.length,
        auxSpace: 'O(V)',
        expectedAction: {
          type: 'pick-node',
          targets: [u],
          prompt: `Click the next node visited by DFS.`,
          hint: `DFS dives into the first unvisited neighbor: ${u}.`,
        },
      }
    );

    for (const nb of adj[u] ?? []) {
      comparisons++;
      if (!visited.has(nb.to)) {
        const edgeStates = edges.map((e) => (e.id === nb.edgeId ? { ...e, state: 'active' as const } : e));
        makeGraphFrame(
          frames,
          { kind: 'graph', nodes, edges: edgeStates, frontier: [...stack, nb.to], frontierLabel: 'Call Stack' },
          {
            active: [u, nb.to],
            done: [...order],
            narration: `Traverse edge ${u} → ${nb.to}.`,
            codeTag: 'recurse',
            comparisons,
            writes: order.length,
            auxSpace: 'O(V)',
          }
        );
        dfs(nb.to, [...stack, nb.to]);
      }
    }
  }

  dfs(start, [start]);

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes, edges, frontier: [], frontierLabel: 'Done' },
    {
      done: [...order],
      narration: `DFS complete! Traversal order: ${order.join(' → ')}.`,
      codeTag: 'done',
      comparisons,
      writes: order.length,
      auxSpace: 'O(V)',
    }
  );
  return frames;
}

export function generateIDDFS(customEdges?: string): StepFrame[] {
  const topo = parseCustomEdges(customEdges) ?? DEFAULT_UNDIRECTED_GRAPH;
  const nodes = topo.nodes.map((n) => ({ ...n }));
  const edges = topo.edges.map((e) => ({ ...e, state: 'idle' as const }));
  const adj = adjOf(edges);
  const start = nodes[0].id;
  const goal = nodes[nodes.length - 1].id;
  const frames: StepFrame[] = [];
  let comparisons = 0;

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes, edges, frontier: [], frontierLabel: 'Depth Limit' },
    {
      pivotOrTarget: [start, goal],
      narration: `Iterative Deepening DFS from ${start} searching for goal ${goal}.`,
      codeTag: 'init',
      comparisons,
      writes: 0,
      auxSpace: 'O(d)',
    }
  );

  let found = false;
  for (let limit = 0; limit <= 4 && !found; limit++) {
    const visitedInPass = new Set<string>();
    const passOrder: string[] = [];

    const dls = (u: string, depth: number) => {
      if (found) return;
      visitedInPass.add(u);
      passOrder.push(u);
      comparisons++;
      makeGraphFrame(
        frames,
        { kind: 'graph', nodes, edges, frontier: [`Limit=${limit}`, `Depth=${depth}`], frontierLabel: 'IDDFS' },
        {
          active: [u],
          pivotOrTarget: [goal],
          done: [...passOrder],
          narration: `Depth Limit ${limit}: visit ${u} at depth ${depth}.`,
          codeTag: 'dls',
          comparisons,
          writes: passOrder.length,
          auxSpace: 'O(d)',
        }
      );
      if (u === goal) {
        found = true;
        makeGraphFrame(
          frames,
          { kind: 'graph', nodes, edges, frontier: [`Found at depth ${depth}`], frontierLabel: 'Goal' },
          {
            done: [...passOrder],
            narration: `Goal ${goal} found at depth limit ${limit}!`,
            codeTag: 'found',
            comparisons,
            writes: passOrder.length,
            auxSpace: 'O(d)',
          }
        );
        return;
      }
      if (depth >= limit) return;
      for (const nb of adj[u] ?? []) {
        if (!visitedInPass.has(nb.to)) dls(nb.to, depth + 1);
      }
    };

    dls(start, 0);
  }
  return frames;
}

export function generateBestFirstOrAStar(isAStar: boolean, customEdges?: string): StepFrame[] {
  const topo = parseCustomEdges(customEdges) ?? DEFAULT_UNDIRECTED_GRAPH;
  const start = topo.nodes[0].id;
  const goal = topo.nodes[topo.nodes.length - 1].id;
  const goalNode = topo.nodes[topo.nodes.length - 1];
  const heuristic = (id: string) => {
    const n = topo.nodes.find((x) => x.id === id);
    if (!n) return 0;
    return Math.round(Math.hypot(goalNode.x - n.x, goalNode.y - n.y) / 10);
  };

  const nodes = topo.nodes.map((n) => ({ ...n, dist: `h=${heuristic(n.id)}` }));
  const edges = topo.edges.map((e) => ({ ...e, state: 'idle' as const }));
  const adj = adjOf(edges);
  const frames: StepFrame[] = [];
  const gScore: Record<string, number> = { [start]: 0 };
  const parent: Record<string, string | null> = { [start]: null };
  const open = new Set<string>([start]);
  const closed = new Set<string>();
  let comparisons = 0;

  makeGraphFrame(
    frames,
    { kind: 'graph', nodes, edges, frontier: [`${start}(${heuristic(start)})`], frontierLabel: isAStar ? 'Open PQ (f=g+h)' : 'Open PQ (h)' },
    {
      pivotOrTarget: [start, goal],
      narration: `${isAStar ? 'A* Search' : 'Greedy Best-First Search'} from ${start} to ${goal}.`,
      codeTag: 'init',
      comparisons,
      writes: 1,
      auxSpace: 'O(V)',
    }
  );

  while (open.size > 0) {
    const u = Array.from(open).sort((a, b) => {
      const fa = (isAStar ? gScore[a] ?? 999 : 0) + heuristic(a);
      const fb = (isAStar ? gScore[b] ?? 999 : 0) + heuristic(b);
      return fa - fb;
    })[0];

    open.delete(u);
    closed.add(u);
    const fVal = (isAStar ? gScore[u] : 0) + heuristic(u);

    makeGraphFrame(
      frames,
      {
        kind: 'graph',
        nodes: nodes.map((n) => ({
          ...n,
          dist: isAStar ? `g=${gScore[n.id] ?? '∞'},h=${heuristic(n.id)}` : `h=${heuristic(n.id)}`,
        })),
        edges,
        frontier: Array.from(open),
        frontierLabel: isAStar ? 'Open Set' : 'PQ',
      },
      {
        active: [u],
        pivotOrTarget: [goal],
        done: Array.from(closed),
        narration: `Pop ${u} (score=${fVal}) from priority queue.`,
        codeTag: 'pop',
        comparisons,
        writes: closed.size,
        auxSpace: 'O(V)',
        expectedAction: {
          type: 'pick-node',
          targets: [u],
          prompt: `Click the lowest-cost node popped next (${isAStar ? 'min f=g+h' : 'min h'}).`,
          hint: `Node ${u} has minimum priority score (${fVal}).`,
        },
      }
    );

    if (u === goal) {
      const pathNodes: string[] = [];
      let cur: string | null = goal;
      while (cur) {
        pathNodes.unshift(cur);
        cur = parent[cur] ?? null;
      }
      const pathEdgeIds = new Set<string>();
      for (let i = 0; i < pathNodes.length - 1; i++) {
        const a = pathNodes[i];
        const b = pathNodes[i + 1];
        const hit = edges.find((e) => (e.from === a && e.to === b) || (e.from === b && e.to === a));
        if (hit) pathEdgeIds.add(hit.id);
      }
      makeGraphFrame(
        frames,
        {
          kind: 'graph',
          nodes,
          edges: edges.map((e) => (pathEdgeIds.has(e.id) ? { ...e, state: 'path' as const } : e)),
          frontier: pathNodes,
          frontierLabel: 'Path',
        },
        {
          done: pathNodes,
          narration: `Reached goal ${goal}! Path: ${pathNodes.join(' → ')}.`,
          codeTag: 'done',
          comparisons,
          writes: pathNodes.length,
          auxSpace: 'O(V)',
        }
      );
      return frames;
    }

    for (const nb of adj[u] ?? []) {
      comparisons++;
      if (closed.has(nb.to)) continue;
      const tentativeG = (gScore[u] ?? 0) + nb.weight;
      if (!open.has(nb.to) || (isAStar && tentativeG < (gScore[nb.to] ?? Infinity))) {
        gScore[nb.to] = tentativeG;
        parent[nb.to] = u;
        open.add(nb.to);
      }
    }
  }

  return frames;
}
