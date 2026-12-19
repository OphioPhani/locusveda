import { GraphEdge, GraphNode, StepFrame } from '../../types/algorithm';
import { makeGraphFrame } from './graphPresets';
import { layoutBinarySearchTree } from '../../utils/treeLayout';

interface BSTNode {
  val: number;
  id: string;
  left: BSTNode | null;
  right: BSTNode | null;
}

function layoutBST(root: BSTNode | null): { nodes: GraphNode[]; edges: GraphEdge[] } {
  return layoutBinarySearchTree(root);
}

function buildStaticBST(values: number[]): BSTNode | null {
  const unique = Array.from(new Set(values)).slice(0, 9);
  let root: BSTNode | null = null;
  const insert = (node: BSTNode | null, val: number): BSTNode => {
    if (!node) return { val, id: `n-${val}`, left: null, right: null };
    if (val < node.val) node.left = insert(node.left, val);
    else if (val > node.val) node.right = insert(node.right, val);
    return node;
  };
  for (const v of unique) root = insert(root, v);
  return root;
}

export function generateBSTOperations(inputArr: number[], target: number): StepFrame[] {
  const unique = Array.from(new Set(inputArr)).slice(0, 9);
  const values = unique.length > 0 ? unique : [45, 25, 65, 15, 35, 55, 75];
  const frames: StepFrame[] = [];
  let comparisons = 0;
  let writes = 1;

  // Seed root immediately so both 2D & 3D render a visible BST on Frame 0 (never a blank stage)
  const root: BSTNode = { val: values[0], id: `n-${values[0]}`, left: null, right: null };

  const annotateBST = (
    base: { nodes: GraphNode[]; edges: GraphEdge[] },
    opts: {
      nodeLabels?: Record<string, string>;
      activeEdges?: Set<string>;
      pathEdges?: Set<string>;
    } = {}
  ) => ({
    nodes: base.nodes.map((n) => ({
      ...n,
      dist: opts.nodeLabels?.[n.id] ?? n.dist,
    })),
    edges: base.edges.map((e) => {
      if (opts.pathEdges?.has(e.id)) return { ...e, state: 'path' as const };
      if (opts.activeEdges?.has(e.id)) return { ...e, state: 'active' as const };
      return e;
    }),
  });

  const gInit = annotateBST(layoutBST(root), { nodeLabels: { [root.id]: 'ROOT' } });
  makeGraphFrame(
    frames,
    {
      kind: 'graph',
      ...gInit,
      frontier: values.slice(1).map(String),
      frontierLabel: 'Next Inserts',
    },
    {
      pivotOrTarget: [root.id],
      done: [root.id],
      narration: `Initialized BST with root ${root.val}. Remaining inserts: [${values.slice(1).join(', ')}], then search for ${target}.`,
      codeTag: 'init',
      comparisons,
      writes,
      auxSpace: 'O(h)',
    }
  );

  for (let i = 1; i < values.length; i++) {
    const val = values[i];
    let curr: BSTNode | null = root;
    const activeEdges = new Set<string>();
    while (curr) {
      comparisons++;
      const goLeft = val < curr.val;
      const g = annotateBST(layoutBST(root), {
        nodeLabels: { [curr.id]: `CMP ${val}` },
        activeEdges,
      });
      makeGraphFrame(
        frames,
        { kind: 'graph', ...g, frontier: [`${val} ${goLeft ? '<' : '>'} ${curr.val}`], frontierLabel: 'Compare' },
        {
          active: [curr.id],
          narration: `Insert ${val}: compare with ${curr.val} → go ${goLeft ? 'LEFT' : 'RIGHT'}.`,
          codeTag: 'compare',
          comparisons,
          writes,
          auxSpace: 'O(h)',
          expectedAction: {
            type: 'pick-node',
            targets: [curr.id],
            prompt: `Inserting ${val}: click the node currently being compared (${curr.val}).`,
            hint: `At node ${curr.val}, ${val} goes ${goLeft ? 'left' : 'right'}.`,
          },
        }
      );
      if (goLeft) {
        if (!curr.left) {
          curr.left = { val, id: `n-${val}`, left: null, right: null };
          activeEdges.add(`${curr.id}-${curr.left.id}`);
          writes++;
          break;
        }
        activeEdges.add(`${curr.id}-${curr.left.id}`);
        curr = curr.left;
      } else {
        if (!curr.right) {
          curr.right = { val, id: `n-${val}`, left: null, right: null };
          activeEdges.add(`${curr.id}-${curr.right.id}`);
          writes++;
          break;
        }
        activeEdges.add(`${curr.id}-${curr.right.id}`);
        curr = curr.right;
      }
    }

    const gAfter = annotateBST(layoutBST(root), {
      nodeLabels: { [`n-${val}`]: 'INSERT' },
      activeEdges,
    });
    makeGraphFrame(
      frames,
      { kind: 'graph', ...gAfter, frontier: [`Inserted ${val}`], frontierLabel: 'Action' },
      {
        done: [`n-${val}`],
        narration: `Inserted leaf ${val} into BST.`,
        codeTag: 'insert',
        comparisons,
        writes,
        auxSpace: 'O(h)',
      }
    );
  }

  // Search phase
  let probe: BSTNode | null = root;
  const searchEdges = new Set<string>();
  const baseSearch = layoutBST(root);
  while (probe) {
    comparisons++;
    const found = probe.val === target;
    const gStep = annotateBST(baseSearch, {
      nodeLabels: { [probe.id]: found ? 'FOUND' : 'PROBE' },
      activeEdges: found ? undefined : searchEdges,
      pathEdges: found ? searchEdges : undefined,
    });
    makeGraphFrame(
      frames,
      { kind: 'graph', ...gStep, frontier: [`Search ${target}`], frontierLabel: 'Search' },
      {
        active: found ? [] : [probe.id],
        done: found ? [probe.id] : [],
        pivotOrTarget: [probe.id],
        narration: `Search ${target}: inspect node ${probe.val} → ${
          found ? 'FOUND!' : target < probe.val ? 'go LEFT' : 'go RIGHT'
        }.`,
        codeTag: found ? 'found' : 'search',
        comparisons,
        writes,
        auxSpace: 'O(h)',
      }
    );
    if (found) break;
    const nextNode: BSTNode | null = target < probe.val ? probe.left : probe.right;
    if (nextNode) searchEdges.add(`${probe.id}-${nextNode.id}`);
    probe = nextNode;
  }

  if (!probe) {
    const gMiss = annotateBST(baseSearch, { activeEdges: searchEdges });
    makeGraphFrame(
      frames,
      { kind: 'graph', ...gMiss, frontier: [`${target} not found`], frontierLabel: 'Search' },
      {
        swapOrReject: gMiss.nodes.map((n) => n.id),
        narration: `Search reached null — ${target} is not in the BST.`,
        codeTag: 'not-found',
        comparisons,
        writes,
        auxSpace: 'O(h)',
      }
    );
  }

  return frames;
}

export function generateTreeTraversals(inputArr: number[]): StepFrame[] {
  const root = buildStaticBST(inputArr);
  const g = layoutBST(root);
  const frames: StepFrame[] = [];
  let comparisons = 0;

  const modes: { name: string; tag: string }[] = [
    { name: 'Inorder (Left → Root → Right)', tag: 'inorder' },
    { name: 'Preorder (Root → Left → Right)', tag: 'preorder' },
    { name: 'Postorder (Left → Right → Root)', tag: 'postorder' },
  ];

  makeGraphFrame(
    frames,
    { kind: 'graph', ...g, frontier: [], frontierLabel: 'Order' },
    {
      narration: `Tree Traversals on BST: will step through Inorder, Preorder, and Postorder.`,
      codeTag: 'init',
      comparisons,
      writes: 0,
      auxSpace: 'O(h)',
    }
  );

  for (const mode of modes) {
    const visited: string[] = [];
    const visitOrder: string[] = [];

    const dfs = (node: BSTNode | null) => {
      if (!node) return;
      if (mode.tag === 'preorder') {
        visited.push(node.id);
        visitOrder.push(String(node.val));
        comparisons++;
        makeGraphFrame(
          frames,
          { kind: 'graph', ...g, frontier: [...visitOrder], frontierLabel: mode.name },
          {
            active: [node.id],
            done: [...visited],
            narration: `${mode.name}: visit ${node.val} → [${visitOrder.join(', ')}]`,
            codeTag: mode.tag,
            comparisons,
            writes: 0,
            auxSpace: 'O(h)',
            expectedAction: {
              type: 'pick-node',
              targets: [node.id],
              prompt: `${mode.name}: click the next node visited.`,
              hint: `Next node in ${mode.tag} is ${node.val}.`,
            },
          }
        );
      }
      dfs(node.left);
      if (mode.tag === 'inorder') {
        visited.push(node.id);
        visitOrder.push(String(node.val));
        comparisons++;
        makeGraphFrame(
          frames,
          { kind: 'graph', ...g, frontier: [...visitOrder], frontierLabel: mode.name },
          {
            active: [node.id],
            done: [...visited],
            narration: `${mode.name}: visit ${node.val} → [${visitOrder.join(', ')}]`,
            codeTag: mode.tag,
            comparisons,
            writes: 0,
            auxSpace: 'O(h)',
            expectedAction: {
              type: 'pick-node',
              targets: [node.id],
              prompt: `${mode.name}: click the next node visited.`,
              hint: `Next node in ${mode.tag} is ${node.val}.`,
            },
          }
        );
      }
      dfs(node.right);
      if (mode.tag === 'postorder') {
        visited.push(node.id);
        visitOrder.push(String(node.val));
        comparisons++;
        makeGraphFrame(
          frames,
          { kind: 'graph', ...g, frontier: [...visitOrder], frontierLabel: mode.name },
          {
            active: [node.id],
            done: [...visited],
            narration: `${mode.name}: visit ${node.val} → [${visitOrder.join(', ')}]`,
            codeTag: mode.tag,
            comparisons,
            writes: 0,
            auxSpace: 'O(h)',
            expectedAction: {
              type: 'pick-node',
              targets: [node.id],
              prompt: `${mode.name}: click the next node visited.`,
              hint: `Next node in ${mode.tag} is ${node.val}.`,
            },
          }
        );
      }
    };

    dfs(root);
  }

  return frames;
}
