export type CodeLanguage =
  | 'pseudocode'
  | 'c'
  | 'cpp'
  | 'java'
  | 'python'
  | 'rust'
  | 'ts'
  | 'go';

export type EngineType =
  | 'array-bar'
  | 'bucket-lanes'
  | 'graph-tree'
  | 'sliding-tape'
  | 'matrix-board'
  | 'complexity-ref';

export type Scene3DType =
  | 'sorting-3d'
  | 'search-3d'
  | 'buckets-3d'
  | 'graph-3d'
  | 'matrix-3d'
  | 'board-3d'
  | 'tape-3d'
  | 'greedy-3d'
  | 'bnb-tree-3d'
  | 'complexity-3d'
  | null;

export interface ArrayVisualState {
  kind: 'array';
  values: number[];
  target?: number;
  range?: [number, number];
  eliminated?: number[];
  labels?: Record<number, string>;
  swapPair?: [number, number];
}

export interface BucketItem {
  value: number | string;
  key?: string;
}

export interface BucketVisualState {
  kind: 'buckets';
  input: number[];
  buckets: { label: string; items: BucketItem[] }[];
  output?: number[];
  activeBucket?: number;
  hashFormula?: string;
}

export interface GraphNode {
  id: string;
  label: string;
  x: number; // 0..100 normalized
  y: number; // 0..100 normalized
  z?: number; // -5..5 3D depth
  value?: string | number;
  dist?: string | number;
  colorGroup?: number;
}

export interface GraphEdge {
  id: string;
  from: string;
  to: string;
  weight?: number;
  flow?: number;
  capacity?: number;
  directed?: boolean;
  state?: 'idle' | 'active' | 'mst' | 'reject' | 'path';
}

export interface GraphVisualState {
  kind: 'graph';
  nodes: GraphNode[];
  edges: GraphEdge[];
  frontier?: string[];
  frontierLabel?: string;
}

export interface TapeVisualState {
  kind: 'tape';
  text: string;
  pattern: string;
  offset: number;
  compareIndex?: number;
  matches: number[];
  auxTable?: {
    title: string;
    headers: string[];
    values: (string | number)[];
  };
}

export interface MatrixVisualState {
  kind: 'matrix';
  mode: 'dp' | 'board' | 'sudoku';
  rows: number;
  cols: number;
  rowHeaders?: string[];
  colHeaders?: string[];
  cells: (string | number | null)[][];
  activeCell?: [number, number];
  highlightCells?: [number, number][];
  rejectCells?: [number, number][];
  doneCells?: [number, number][];
  fixedCells?: [number, number][];
  treeSnapshot?: GraphVisualState;
}

export interface ComplexityRefVisualState {
  kind: 'complexity-ref';
}

export type VisualState =
  | ArrayVisualState
  | BucketVisualState
  | GraphVisualState
  | TapeVisualState
  | MatrixVisualState
  | ComplexityRefVisualState;

export type ExpectedActionType =
  | 'swap'
  | 'pick-index'
  | 'pick-node'
  | 'pick-bucket'
  | 'pick-cell'
  | 'confirm-step';

export interface ExpectedAction {
  type: ExpectedActionType;
  targets: (number | string)[];
  prompt: string;
  hint: string;
}

export interface StepFrame {
  state: VisualState;
  activeIndices: (number | string)[];
  pivotOrTargetIndices: (number | string)[];
  swapOrRejectIndices: (number | string)[];
  doneIndices: (number | string)[];
  narration: string;
  codeTag: string;
  metrics: {
    comparisons: number;
    writes: number;
    auxSpace: string;
  };
  expectedAction?: ExpectedAction;
}

export interface AlgorithmInput {
  array: number[];
  target: number;
  text: string;
  pattern: string;
  graphPreset?: string;
  customEdges?: string; // "A-B:4,B-C:2"
  dpParamA?: string; // e.g. string 1 or capacity
  dpParamB?: string; // e.g. string 2 or weights/values
  boardSize?: number; // e.g. N for N-Queens or Sudoku size
}

export interface ComplexityInfo {
  best: string;
  average: string;
  worst: string;
  space: string;
  stable?: string;
  inPlace?: string;
}

export type InputKind =
  | 'array'
  | 'array-target'
  | 'hash'
  | 'string-match'
  | 'graph'
  | 'tree'
  | 'dp-knapsack'
  | 'dp-strings'
  | 'dp-coin'
  | 'dp-chain'
  | 'board-n'
  | 'sudoku'
  | 'greedy-items'
  | 'none';

export interface AlgorithmMeta {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  engine: EngineType;
  scene3d: Scene3DType;
  inputKind: InputKind;
  requiresSorted?: boolean;
  description: string;
  complexity: ComplexityInfo;
  defaultInput: AlgorithmInput;
}

export interface CodeImpl {
  code: string;
  tagLines: Record<string, number[]>;
}

export type AlgorithmCodeMap = Record<CodeLanguage, CodeImpl>;

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MistakeRecord {
  stepIndex: number;
  prompt: string;
  userMove: string;
  expectedMove: string;
}
