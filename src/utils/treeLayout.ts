import { GraphEdge, GraphNode } from '../types/algorithm';

export interface BinaryTreeLike {
  id: string;
  label?: string;
  val?: number;
  left?: BinaryTreeLike | null;
  right?: BinaryTreeLike | null;
}

/**
 * Overlap-free Reingold-Tilford-style layout for a forest of binary trees (used by Huffman Coding).
 * Every leaf receives an exclusive horizontal column across [8..92], and each internal node
 * sits centered above its children, preventing sibling/subtree collisions at any merge depth.
 */
export function layoutBinaryForest(
  roots: BinaryTreeLike[],
  opts: { directed?: boolean; edgeWeights?: [number, number] } = {}
): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];

  if (roots.length === 0) return { nodes, edges };

  const countLeaves = (n: BinaryTreeLike | null | undefined): number => {
    if (!n) return 0;
    if (!n.left && !n.right) return 1;
    return countLeaves(n.left) + countLeaves(n.right);
  };

  const getHeight = (n: BinaryTreeLike | null | undefined): number => {
    if (!n) return 0;
    return 1 + Math.max(getHeight(n.left), getHeight(n.right));
  };

  const totalLeaves = roots.reduce((sum, r) => sum + countLeaves(r), 0);
  const maxDepth = Math.max(1, ...roots.map((r) => getHeight(r)));
  const minX = 9;
  const maxX = 91;
  const minY = maxDepth === 1 ? 48 : 14;
  const maxY = 86;
  const yStep = maxDepth <= 1 ? 0 : (maxY - minY) / (maxDepth - 1);

  let leafCursor = 0;

  const assignX = (n: BinaryTreeLike, depth: number): number => {
    let x: number;
    if (!n.left && !n.right) {
      x =
        totalLeaves <= 1
          ? 50
          : minX + (leafCursor / (totalLeaves - 1)) * (maxX - minX);
      leafCursor++;
    } else {
      const childXs: number[] = [];
      if (n.left) {
        const lx = assignX(n.left, depth + 1);
        childXs.push(lx);
        edges.push({
          id: `${n.id}-${n.left.id}`,
          from: n.id,
          to: n.left.id,
          weight: opts.edgeWeights?.[0],
          directed: opts.directed ?? true,
        });
      }
      if (n.right) {
        const rx = assignX(n.right, depth + 1);
        childXs.push(rx);
        edges.push({
          id: `${n.id}-${n.right.id}`,
          from: n.id,
          to: n.right.id,
          weight: opts.edgeWeights?.[1],
          directed: opts.directed ?? true,
        });
      }
      x = childXs.reduce((a, b) => a + b, 0) / childXs.length;
    }

    const y = Math.round((minY + depth * yStep) * 100) / 100;
    nodes.push({
      id: n.id,
      label: n.label ?? String(n.val ?? n.id),
      x: Math.round(x * 100) / 100,
      y,
      z: (depth % 2 === 0 ? 1 : -1) * 0.55,
      value: n.val,
    });
    return x;
  };

  for (const r of roots) {
    assignX(r, 0);
  }

  return { nodes, edges };
}

/**
 * Overlap-free in-order layout for a Binary Search Tree.
 * Guarantees unique X coordinates per node in sorted in-order rank and clean depth rows.
 */
export function layoutBinarySearchTree(root: BinaryTreeLike | null): {
  nodes: GraphNode[];
  edges: GraphEdge[];
} {
  if (!root) return { nodes: [], edges: [] };

  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];

  const getSize = (n: BinaryTreeLike | null | undefined): number =>
    n ? 1 + getSize(n.left) + getSize(n.right) : 0;
  const getHeight = (n: BinaryTreeLike | null | undefined): number =>
    n ? 1 + Math.max(getHeight(n.left), getHeight(n.right)) : 0;

  const total = getSize(root);
  const height = getHeight(root);
  const minX = 8;
  const maxX = 92;
  const minY = height === 1 ? 45 : 14;
  const maxY = 86;
  const yStep = height <= 1 ? 0 : (maxY - minY) / (height - 1);

  let rank = 0;

  const walk = (n: BinaryTreeLike | null | undefined, depth: number) => {
    if (!n) return;
    walk(n.left, depth + 1);
    const x =
      total <= 1 ? 50 : minX + (rank / (total - 1)) * (maxX - minX);
    rank++;
    const y = minY + depth * yStep;

    nodes.push({
      id: n.id,
      label: n.label ?? String(n.val ?? n.id),
      x: Math.round(x * 100) / 100,
      y: Math.round(y * 100) / 100,
      z: (depth % 2 === 0 ? 1 : -1) * 0.6,
      value: n.val,
    });

    if (n.left) {
      edges.push({ id: `${n.id}-${n.left.id}`, from: n.id, to: n.left.id, directed: true });
    }
    if (n.right) {
      edges.push({ id: `${n.id}-${n.right.id}`, from: n.id, to: n.right.id, directed: true });
    }

    walk(n.right, depth + 1);
  };

  walk(root, 0);
  return { nodes, edges };
}
