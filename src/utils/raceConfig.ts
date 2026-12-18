import { ALGORITHM_CATALOG, generateFrames, getAlgoMeta } from '../algorithms/registry';
import { AlgorithmInput, AlgorithmMeta, StepFrame } from '../types/algorithm';

export type RaceCategory = 'sorting' | 'searching' | 'graphs';

export const RACE_CATEGORIES: {
  id: RaceCategory;
  label: string;
  defaultA: string;
  defaultB: string;
  defaultInput: AlgorithmInput;
}[] = [
  {
    id: 'sorting',
    label: 'Sorting Techniques',
    defaultA: 'bubble-sort',
    defaultB: 'quick-sort',
    defaultInput: {
      array: [38, 17, 52, 9, 44, 23, 61, 14],
      target: 23,
      text: '',
      pattern: '',
    },
  },
  {
    id: 'searching',
    label: 'Searching Techniques',
    defaultA: 'linear-search',
    defaultB: 'binary-search',
    defaultInput: {
      array: [5, 12, 19, 27, 34, 42, 56, 68, 79, 91],
      target: 68,
      text: '',
      pattern: '',
    },
  },
  {
    id: 'graphs',
    label: 'Graphs & Shortest Paths',
    defaultA: 'bfs',
    defaultB: 'dijkstra',
    defaultInput: {
      array: [1, 2, 3],
      target: 3,
      text: '',
      pattern: '',
    },
  },
];

export function getRaceCompatibleAlgos(category: RaceCategory): AlgorithmMeta[] {
  if (category === 'sorting') {
    return ALGORITHM_CATALOG.filter(
      (a) => a.category === '1. Sorting Techniques' && a.engine === 'array-bar'
    );
  }
  if (category === 'searching') {
    return ALGORITHM_CATALOG.filter(
      (a) => a.category === '2. Searching Techniques' && a.scene3d === 'search-3d'
    );
  }
  return ALGORITHM_CATALOG.filter(
    (a) =>
      a.category === '3. Trees & Graph Algorithms' &&
      a.engine === 'graph-tree' &&
      a.inputKind === 'graph' &&
      a.id !== 'topological-sort' &&
      a.id !== 'scc'
  );
}

export function buildRaceFrames(
  algoA: string,
  algoB: string,
  input: AlgorithmInput
): { framesA: StepFrame[]; framesB: StepFrame[] } {
  const metaA = getAlgoMeta(algoA);
  const metaB = getAlgoMeta(algoB);
  const inputA =
    metaA.requiresSorted
      ? { ...input, array: [...input.array].sort((a, b) => a - b) }
      : input;
  const inputB =
    metaB.requiresSorted
      ? { ...input, array: [...input.array].sort((a, b) => a - b) }
      : input;

  return {
    framesA: generateFrames(algoA, inputA),
    framesB: generateFrames(algoB, inputB),
  };
}
