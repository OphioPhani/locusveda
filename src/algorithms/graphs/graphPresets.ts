import { GraphEdge, GraphNode, GraphVisualState, StepFrame } from '../../types/algorithm';
import { pushFrame } from '../helpers';

export interface GraphTopology {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export const DEFAULT_UNDIRECTED_GRAPH: GraphTopology = {
  nodes: [
    { id: 'A', label: 'A', x: 18, y: 50, z: 0 },
    { id: 'B', label: 'B', x: 38, y: 20, z: 1.5 },
    { id: 'C', label: 'C', x: 38, y: 80, z: -1.5 },
    { id: 'D', label: 'D', x: 64, y: 20, z: -1.2 },
    { id: 'E', label: 'E', x: 64, y: 80, z: 1.2 },
    { id: 'F', label: 'F', x: 84, y: 50, z: 0 },
  ],
  edges: [
    { id: 'A-B', from: 'A', to: 'B', weight: 4 },
    { id: 'A-C', from: 'A', to: 'C', weight: 2 },
    { id: 'B-C', from: 'B', to: 'C', weight: 1 },
    { id: 'B-D', from: 'B', to: 'D', weight: 5 },
    { id: 'C-D', from: 'C', to: 'D', weight: 8 },
    { id: 'C-E', from: 'C', to: 'E', weight: 10 },
    { id: 'D-E', from: 'D', to: 'E', weight: 2 },
    { id: 'D-F', from: 'D', to: 'F', weight: 6 },
    { id: 'E-F', from: 'E', to: 'F', weight: 3 },
  ],
};

export const DEFAULT_DAG_GRAPH: GraphTopology = {
  nodes: [
    { id: '0', label: '0', x: 15, y: 30, z: 1 },
    { id: '1', label: '1', x: 15, y: 72, z: -1 },
    { id: '2', label: '2', x: 42, y: 22, z: 0 },
    { id: '3', label: '3', x: 42, y: 68, z: 1.2 },
    { id: '4', label: '4', x: 70, y: 32, z: -1.2 },
    { id: '5', label: '5', x: 85, y: 66, z: 0 },
  ],
  edges: [
    { id: '0-2', from: '0', to: '2', weight: 3, directed: true },
    { id: '0-3', from: '0', to: '3', weight: 2, directed: true },
    { id: '1-3', from: '1', to: '3', weight: 4, directed: true },
    { id: '2-4', from: '2', to: '4', weight: 5, directed: true },
    { id: '3-4', from: '3', to: '4', weight: 1, directed: true },
    { id: '3-5', from: '3', to: '5', weight: 6, directed: true },
    { id: '4-5', from: '4', to: '5', weight: 2, directed: true },
  ],
};

export const DEFAULT_SCC_GRAPH: GraphTopology = {
  nodes: [
    { id: 'A', label: 'A', x: 18, y: 28, z: 1 },
    { id: 'B', label: 'B', x: 35, y: 68, z: -1 },
    { id: 'C', label: 'C', x: 16, y: 72, z: 0.5 },
    { id: 'D', label: 'D', x: 60, y: 35, z: -1.2 },
    { id: 'E', label: 'E', x: 82, y: 28, z: 1 },
    { id: 'F', label: 'F', x: 76, y: 74, z: 0 },
  ],
  edges: [
    { id: 'A-B', from: 'A', to: 'B', directed: true },
    { id: 'B-C', from: 'B', to: 'C', directed: true },
    { id: 'C-A', from: 'C', to: 'A', directed: true },
    { id: 'B-D', from: 'B', to: 'D', directed: true },
    { id: 'D-E', from: 'D', to: 'E', directed: true },
    { id: 'E-F', from: 'E', to: 'F', directed: true },
    { id: 'F-D', from: 'F', to: 'D', directed: true },
  ],
};

export const DEFAULT_FLOW_GRAPH: GraphTopology = {
  nodes: [
    { id: 'S', label: 'S', x: 14, y: 50, z: 0 },
    { id: 'A', label: 'A', x: 42, y: 22, z: 1.5 },
    { id: 'B', label: 'B', x: 42, y: 78, z: -1.5 },
    { id: 'C', label: 'C', x: 70, y: 22, z: -1.2 },
    { id: 'D', label: 'D', x: 70, y: 78, z: 1.2 },
    { id: 'T', label: 'T', x: 88, y: 50, z: 0 },
  ],
  edges: [
    { id: 'S-A', from: 'S', to: 'A', capacity: 10, flow: 0, directed: true },
    { id: 'S-B', from: 'S', to: 'B', capacity: 8, flow: 0, directed: true },
    { id: 'A-B', from: 'A', to: 'B', capacity: 2, flow: 0, directed: true },
    { id: 'A-C', from: 'A', to: 'C', capacity: 7, flow: 0, directed: true },
    { id: 'B-D', from: 'B', to: 'D', capacity: 9, flow: 0, directed: true },
    { id: 'D-C', from: 'D', to: 'C', capacity: 4, flow: 0, directed: true },
    { id: 'C-T', from: 'C', to: 'T', capacity: 10, flow: 0, directed: true },
    { id: 'D-T', from: 'D', to: 'T', capacity: 8, flow: 0, directed: true },
  ],
};

export function parseCustomEdges(customEdges?: string, directed = false): GraphTopology | null {
  if (!customEdges || !customEdges.trim()) return null;
  const parts = customEdges.split(',').map((s) => s.trim()).filter(Boolean);
  if (parts.length === 0) return null;
  const nodeIds = new Set<string>();
  const edges: GraphEdge[] = [];
  for (const part of parts) {
    const [pair, wStr] = part.split(':');
    const [u, v] = (pair ?? '').split('-').map((s) => s.trim().toUpperCase());
    if (!u || !v) continue;
    nodeIds.add(u);
    nodeIds.add(v);
    const w = wStr ? Number(wStr) : 1;
    edges.push({
      id: `${u}-${v}`,
      from: u,
      to: v,
      weight: Number.isFinite(w) ? w : 1,
      directed,
      capacity: Number.isFinite(w) ? w : 5,
      flow: 0,
    });
  }
  if (nodeIds.size < 2 || edges.length === 0) return null;
  const arr = Array.from(nodeIds);
  const nodes: GraphNode[] = arr.map((id, idx) => {
    const angle = (idx / arr.length) * Math.PI * 2 - Math.PI / 2;
    return {
      id,
      label: id,
      x: Math.round(50 + 34 * Math.cos(angle)),
      y: Math.round(50 + 32 * Math.sin(angle)),
      z: Math.round(Math.sin(angle * 2) * 15) / 10,
    };
  });
  return { nodes, edges };
}

export function makeGraphFrame(
  frames: StepFrame[],
  state: GraphVisualState,
  opts: {
    active?: (number | string)[];
    pivotOrTarget?: (number | string)[];
    swapOrReject?: (number | string)[];
    done?: (number | string)[];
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
      kind: 'graph',
      nodes: state.nodes.map((n) => ({ ...n })),
      edges: state.edges.map((e) => ({ ...e })),
      frontier: state.frontier ? [...state.frontier] : undefined,
      frontierLabel: state.frontierLabel,
    },
    activeIndices: opts.active ?? [],
    pivotOrTargetIndices: opts.pivotOrTarget ?? [],
    swapOrRejectIndices: opts.swapOrReject ?? [],
    doneIndices: opts.done ?? [],
    narration: opts.narration,
    codeTag: opts.codeTag,
    metrics: { comparisons: opts.comparisons, writes: opts.writes, auxSpace: opts.auxSpace },
    expectedAction: opts.expectedAction,
  });
}
