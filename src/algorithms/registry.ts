import { AlgorithmInput, AlgorithmMeta, StepFrame } from '../types/algorithm';
import { generateBubbleSort, generateInsertionSort, generateSelectionSort } from './sorting/elementary';
import { generateHeapSort, generateMergeSort, generateQuickSort, generateShellSort } from './sorting/efficient';
import { generateBucketSort, generateCountingSort, generateRadixSort } from './sorting/nonComparison';
import { generateIntrosort, generateTimsort } from './sorting/hybrid';
import {
  generateBinarySearch,
  generateExponentialSearch,
  generateInterpolationSearch,
  generateJumpSearch,
  generateLinearSearch,
  generateTernarySearch,
} from './searching/arraySearch';
import { generateHashTable } from './searching/hashing';
import {
  generateBoyerMoore,
  generateKMP,
  generateNaiveStringSearch,
  generateRabinKarp,
} from './searching/stringSearch';
import { generateBSTOperations, generateTreeTraversals } from './graphs/trees';
import {
  generateBestFirstOrAStar,
  generateBFS,
  generateDFS,
  generateIDDFS,
} from './graphs/traversal';
import {
  generateBellmanFord,
  generateDijkstra,
  generateFloydWarshall,
} from './graphs/shortestPath';
import {
  generateFordFulkerson,
  generateKruskalsMST,
  generatePrimsMST,
  generateSCC,
  generateTopologicalSort,
} from './graphs/mstAndStructure';
import {
  generateActivitySelection,
  generateFractionalKnapsack,
  generateHuffmanCoding,
  generateJobSequencing,
} from './paradigms/greedy';
import {
  generateCoinChange,
  generateEditDistance,
  generateKnapsack01,
  generateLCS,
  generateMatrixChain,
} from './paradigms/dp';
import {
  generateGraphColoring,
  generateNQueens,
  generateSubsetSum,
  generateSudokuSolver,
} from './paradigms/backtracking';
import {
  generateKnapsackBranchAndBound,
  generateTSPBranchAndBound,
} from './paradigms/branchAndBound';

const DEFAULT_SORT_INPUT: AlgorithmInput = {
  array: [38, 17, 52, 9, 44, 23, 61, 14],
  target: 23,
  text: 'ABABDABACDABABCABAB',
  pattern: 'ABABCABAB',
};

const DEFAULT_SEARCH_SORTED_INPUT: AlgorithmInput = {
  array: [5, 12, 19, 27, 34, 42, 56, 68, 79, 91],
  target: 56,
  text: 'ABABDABACDABABCABAB',
  pattern: 'ABABCABAB',
};

const DEFAULT_HASH_INPUT: AlgorithmInput = {
  array: [18, 25, 11, 20, 7, 14, 10],
  target: 14,
  text: '',
  pattern: '',
};

export const ALGORITHM_CATALOG: AlgorithmMeta[] = [
  // 1. SORTING TECHNIQUES
  {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: '1. Sorting Techniques',
    subCategory: 'Elementary Sorts',
    engine: 'array-bar',
    scene3d: 'sorting-3d',
    inputKind: 'array',
    description: 'Repeatedly compares adjacent elements and swaps them if out of order, bubbling the largest element to the end each pass.',
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Yes', inPlace: 'Yes' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: '1. Sorting Techniques',
    subCategory: 'Elementary Sorts',
    engine: 'array-bar',
    scene3d: 'sorting-3d',
    inputKind: 'array',
    description: 'Scans the unsorted suffix to find the minimum element and swaps it into the next sorted slot.',
    complexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'No', inPlace: 'Yes' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    category: '1. Sorting Techniques',
    subCategory: 'Elementary Sorts',
    engine: 'array-bar',
    scene3d: 'sorting-3d',
    inputKind: 'array',
    description: 'Builds a sorted prefix one element at a time by shifting larger elements right and inserting the key.',
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Yes', inPlace: 'Yes' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'merge-sort',
    name: 'Merge Sort',
    category: '1. Sorting Techniques',
    subCategory: 'Divide & Conquer / Efficient',
    engine: 'array-bar',
    scene3d: 'sorting-3d',
    inputKind: 'array',
    description: 'Recursively divides the array in halves and merges sorted subarrays in guaranteed O(n log n) time.',
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)', stable: 'Yes', inPlace: 'No' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'quick-sort',
    name: 'Quick Sort',
    category: '1. Sorting Techniques',
    subCategory: 'Divide & Conquer / Efficient',
    engine: 'array-bar',
    scene3d: 'sorting-3d',
    inputKind: 'array',
    description: 'Partitions elements around a pivot into ≤ pivot and > pivot regions, then recursively sorts both partitions.',
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)', stable: 'No', inPlace: 'Yes' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'heap-sort',
    name: 'Heap Sort',
    category: '1. Sorting Techniques',
    subCategory: 'Divide & Conquer / Efficient',
    engine: 'array-bar',
    scene3d: 'sorting-3d',
    inputKind: 'array',
    description: 'Builds a Max-Heap in place, then repeatedly extracts the maximum element to the sorted tail.',
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)', stable: 'No', inPlace: 'Yes' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'shell-sort',
    name: 'Shell Sort',
    category: '1. Sorting Techniques',
    subCategory: 'Divide & Conquer / Efficient',
    engine: 'array-bar',
    scene3d: 'sorting-3d',
    inputKind: 'array',
    description: 'Generalizes Insertion Sort by sorting elements separated by shrinking gap intervals.',
    complexity: { best: 'O(n log n)', average: 'O(n^1.3)', worst: 'O(n²)', space: 'O(1)', stable: 'No', inPlace: 'Yes' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'counting-sort',
    name: 'Counting Sort',
    category: '1. Sorting Techniques',
    subCategory: 'Non-Comparison / Linear-Time',
    engine: 'bucket-lanes',
    scene3d: 'buckets-3d',
    inputKind: 'array',
    description: 'Counts occurrences of integer keys into frequency buckets and emits them in order without comparisons.',
    complexity: { best: 'O(n + k)', average: 'O(n + k)', worst: 'O(n + k)', space: 'O(n + k)', stable: 'Yes', inPlace: 'No' },
    defaultInput: { ...DEFAULT_SORT_INPUT, array: [4, 2, 7, 2, 9, 1, 4, 6] },
  },
  {
    id: 'radix-sort',
    name: 'Radix Sort',
    category: '1. Sorting Techniques',
    subCategory: 'Non-Comparison / Linear-Time',
    engine: 'bucket-lanes',
    scene3d: 'buckets-3d',
    inputKind: 'array',
    description: 'Sorts integers digit-by-digit from least significant to most significant digit using stable bucket passes.',
    complexity: { best: 'O(d(n + b))', average: 'O(d(n + b))', worst: 'O(d(n + b))', space: 'O(n + b)', stable: 'Yes', inPlace: 'No' },
    defaultInput: { ...DEFAULT_SORT_INPUT, array: [170, 45, 75, 90, 24, 2, 66] },
  },
  {
    id: 'bucket-sort',
    name: 'Bucket Sort',
    category: '1. Sorting Techniques',
    subCategory: 'Non-Comparison / Linear-Time',
    engine: 'bucket-lanes',
    scene3d: 'buckets-3d',
    inputKind: 'array',
    description: 'Distributes elements into range buckets, sorts each bucket individually, and concatenates them.',
    complexity: { best: 'O(n + k)', average: 'O(n + k)', worst: 'O(n²)', space: 'O(n + k)', stable: 'Yes', inPlace: 'No' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'timsort',
    name: 'Timsort',
    category: '1. Sorting Techniques',
    subCategory: 'Hybrid & Real-World',
    engine: 'array-bar',
    scene3d: 'sorting-3d',
    inputKind: 'array',
    description: 'Python/Java production sort combining Insertion Sort on small runs with bottom-up Merge Sort.',
    complexity: { best: 'O(n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)', stable: 'Yes', inPlace: 'No' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'introsort',
    name: 'Introsort',
    category: '1. Sorting Techniques',
    subCategory: 'Hybrid & Real-World',
    engine: 'array-bar',
    scene3d: 'sorting-3d',
    inputKind: 'array',
    description: 'C++ std::sort engine: starts with Quicksort, switches to Heapsort if recursion exceeds 2·log(n), and finishes small runs with Insertion Sort.',
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(log n)', stable: 'No', inPlace: 'Yes' },
    defaultInput: DEFAULT_SORT_INPUT,
  },

  // 2. SEARCHING TECHNIQUES
  {
    id: 'linear-search',
    name: 'Linear Search',
    category: '2. Searching Techniques',
    subCategory: 'Array & Sequence Searching',
    engine: 'array-bar',
    scene3d: 'search-3d',
    inputKind: 'array-target',
    description: 'Sequentially checks each element from left to right until the target is found or the array ends.',
    complexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    category: '2. Searching Techniques',
    subCategory: 'Array & Sequence Searching',
    engine: 'array-bar',
    scene3d: 'search-3d',
    inputKind: 'array-target',
    requiresSorted: true,
    description: 'Repeatedly halves a sorted search interval by comparing the target against the midpoint.',
    complexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)', space: 'O(1)' },
    defaultInput: DEFAULT_SEARCH_SORTED_INPUT,
  },
  {
    id: 'jump-search',
    name: 'Jump Search',
    category: '2. Searching Techniques',
    subCategory: 'Array & Sequence Searching',
    engine: 'array-bar',
    scene3d: 'search-3d',
    inputKind: 'array-target',
    requiresSorted: true,
    description: 'Leaps ahead by fixed blocks of size √n, then performs a linear scan inside the matching block.',
    complexity: { best: 'O(1)', average: 'O(√n)', worst: 'O(√n)', space: 'O(1)' },
    defaultInput: DEFAULT_SEARCH_SORTED_INPUT,
  },
  {
    id: 'interpolation-search',
    name: 'Interpolation Search',
    category: '2. Searching Techniques',
    subCategory: 'Array & Sequence Searching',
    engine: 'array-bar',
    scene3d: 'search-3d',
    inputKind: 'array-target',
    requiresSorted: true,
    description: 'Estimates the probe index proportionally to the target value relative to range endpoints.',
    complexity: { best: 'O(1)', average: 'O(log log n)', worst: 'O(n)', space: 'O(1)' },
    defaultInput: DEFAULT_SEARCH_SORTED_INPUT,
  },
  {
    id: 'exponential-search',
    name: 'Exponential Search',
    category: '2. Searching Techniques',
    subCategory: 'Array & Sequence Searching',
    engine: 'array-bar',
    scene3d: 'search-3d',
    inputKind: 'array-target',
    requiresSorted: true,
    description: 'Doubles the bound (1, 2, 4, 8...) to bracket the target range, then runs Binary Search inside it.',
    complexity: { best: 'O(1)', average: 'O(log i)', worst: 'O(log n)', space: 'O(1)' },
    defaultInput: DEFAULT_SEARCH_SORTED_INPUT,
  },
  {
    id: 'ternary-search',
    name: 'Ternary Search',
    category: '2. Searching Techniques',
    subCategory: 'Array & Sequence Searching',
    engine: 'array-bar',
    scene3d: 'search-3d',
    inputKind: 'array-target',
    requiresSorted: true,
    description: 'Splits the sorted search range into thirds using two midpoints (mid1 and mid2).',
    complexity: { best: 'O(1)', average: 'O(log₃ n)', worst: 'O(log₃ n)', space: 'O(1)' },
    defaultInput: DEFAULT_SEARCH_SORTED_INPUT,
  },
  {
    id: 'hash-chaining',
    name: 'Hash Table (Chaining)',
    category: '2. Searching Techniques',
    subCategory: 'Hashing',
    engine: 'bucket-lanes',
    scene3d: 'buckets-3d',
    inputKind: 'hash',
    description: 'Maps keys via h(k) = k mod m and stores colliding keys in linked chains at each slot.',
    complexity: { best: 'O(1)', average: 'O(1 + α)', worst: 'O(n)', space: 'O(n + m)' },
    defaultInput: DEFAULT_HASH_INPUT,
  },
  {
    id: 'hash-linear',
    name: 'Hash Table (Linear Probing)',
    category: '2. Searching Techniques',
    subCategory: 'Hashing',
    engine: 'bucket-lanes',
    scene3d: 'buckets-3d',
    inputKind: 'hash',
    description: 'Open addressing that resolves collisions by checking consecutive slots (h(k) + i) mod m.',
    complexity: { best: 'O(1)', average: 'O(1/(1-α))', worst: 'O(n)', space: 'O(m)' },
    defaultInput: DEFAULT_HASH_INPUT,
  },
  {
    id: 'hash-quadratic',
    name: 'Hash Table (Quadratic Probing)',
    category: '2. Searching Techniques',
    subCategory: 'Hashing',
    engine: 'bucket-lanes',
    scene3d: 'buckets-3d',
    inputKind: 'hash',
    description: 'Open addressing using quadratic offsets (h(k) + i²) mod m to reduce primary clustering.',
    complexity: { best: 'O(1)', average: 'O(1/(1-α))', worst: 'O(n)', space: 'O(m)' },
    defaultInput: DEFAULT_HASH_INPUT,
  },
  {
    id: 'hash-double',
    name: 'Hash Table (Double Hashing)',
    category: '2. Searching Techniques',
    subCategory: 'Hashing',
    engine: 'bucket-lanes',
    scene3d: 'buckets-3d',
    inputKind: 'hash',
    description: 'Uses a second hash function h2(k) as the probe step size to eliminate primary and secondary clustering.',
    complexity: { best: 'O(1)', average: 'O(1/(1-α))', worst: 'O(n)', space: 'O(m)' },
    defaultInput: DEFAULT_HASH_INPUT,
  },
  {
    id: 'naive-string',
    name: 'Naive Pattern Matching',
    category: '2. Searching Techniques',
    subCategory: 'String Searching / Pattern Matching',
    engine: 'sliding-tape',
    scene3d: 'tape-3d',
    inputKind: 'string-match',
    description: 'Slides the pattern one character at a time across the text and checks all characters at each shift.',
    complexity: { best: 'O(n)', average: 'O(n·m)', worst: 'O(n·m)', space: 'O(1)' },
    defaultInput: { ...DEFAULT_SORT_INPUT, text: 'ABABCABABD', pattern: 'ABAB' },
  },
  {
    id: 'kmp',
    name: 'KMP (Knuth-Morris-Pratt)',
    category: '2. Searching Techniques',
    subCategory: 'String Searching / Pattern Matching',
    engine: 'sliding-tape',
    scene3d: 'tape-3d',
    inputKind: 'string-match',
    description: 'Precomputes an LPS prefix-suffix table so mismatches never backtrack the text pointer.',
    complexity: { best: 'O(n + m)', average: 'O(n + m)', worst: 'O(n + m)', space: 'O(m)' },
    defaultInput: { ...DEFAULT_SORT_INPUT, text: 'ABABDABACDABABCABAB', pattern: 'ABABCABAB' },
  },
  {
    id: 'rabin-karp',
    name: 'Rabin-Karp',
    category: '2. Searching Techniques',
    subCategory: 'String Searching / Pattern Matching',
    engine: 'sliding-tape',
    scene3d: 'tape-3d',
    inputKind: 'string-match',
    description: 'Uses a rolling polynomial hash to compare pattern and text windows in O(1) per shift.',
    complexity: { best: 'O(n + m)', average: 'O(n + m)', worst: 'O(n·m)', space: 'O(1)' },
    defaultInput: { ...DEFAULT_SORT_INPUT, text: 'GEEKSFORGEEKS', pattern: 'GEEK' },
  },
  {
    id: 'boyer-moore',
    name: 'Boyer-Moore',
    category: '2. Searching Techniques',
    subCategory: 'String Searching / Pattern Matching',
    engine: 'sliding-tape',
    scene3d: 'tape-3d',
    inputKind: 'string-match',
    description: 'Matches right-to-left and uses the Bad Character heuristic to skip multiple shifts at once.',
    complexity: { best: 'O(n / m)', average: 'O(n)', worst: 'O(n·m)', space: 'O(|Σ|)' },
    defaultInput: { ...DEFAULT_SORT_INPUT, text: 'ABAAABCDABC', pattern: 'ABC' },
  },

  // 3. TREES & GRAPH ALGORITHMS
  {
    id: 'bst-ops',
    name: 'Binary Search Tree (BST)',
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Tree Structures & Operations',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'tree',
    description: 'Builds a BST dynamically from keys and searches for the target using left < root < right ordering.',
    complexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(n)', space: 'O(n)' },
    defaultInput: { ...DEFAULT_SORT_INPUT, array: [50, 30, 70, 20, 40, 60, 80], target: 60 },
  },
  {
    id: 'tree-traversals',
    name: 'Tree Traversals (In/Pre/Post)',
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Tree Structures & Operations',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'tree',
    description: 'Demonstrates depth-first Inorder (LNR), Preorder (NLR), and Postorder (LRN) traversals on a BST.',
    complexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)', space: 'O(h)' },
    defaultInput: { ...DEFAULT_SORT_INPUT, array: [40, 20, 60, 10, 30, 50, 70], target: 30 },
  },
  {
    id: 'bfs',
    name: 'Breadth-First Search (BFS)',
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Graph Search & Traversal',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'graph',
    description: 'Explores vertices level-by-level using a FIFO Queue, guaranteeing shortest path in unweighted graphs.',
    complexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'dfs',
    name: 'Depth-First Search (DFS)',
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Graph Search & Traversal',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'graph',
    description: 'Explores as deep as possible along each branch before backtracking via recursion / call stack.',
    complexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'iddfs',
    name: 'Iterative Deepening DFS',
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Graph Search & Traversal',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'graph',
    description: 'Runs depth-limited DFS with increasing depth limits (0, 1, 2...), combining BFS optimality with DFS memory.',
    complexity: { best: 'O(b^d)', average: 'O(b^d)', worst: 'O(b^d)', space: 'O(d)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'best-first',
    name: 'Best-First Search',
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Graph Search & Traversal',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'graph',
    description: 'Informed greedy search that always expands the frontier node with lowest heuristic estimate h(n) to the goal.',
    complexity: { best: 'O(E)', average: 'O(b^m)', worst: 'O(b^m)', space: 'O(V)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'a-star',
    name: 'A* Search',
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Graph Search & Traversal',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'graph',
    description: 'Optimal heuristic pathfinder minimizing f(n) = g(n) + h(n) (actual cost + admissible heuristic).',
    complexity: { best: 'O(E)', average: 'O(E log V)', worst: 'O(b^d)', space: 'O(V)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'dijkstra',
    name: "Dijkstra's Algorithm",
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Shortest Path',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'graph',
    description: 'Computes single-source shortest paths on graphs with non-negative edge weights using greedy relaxation.',
    complexity: { best: 'O((V+E) log V)', average: 'O((V+E) log V)', worst: 'O((V+E) log V)', space: 'O(V)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'bellman-ford',
    name: 'Bellman-Ford',
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Shortest Path',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'graph',
    description: 'Relaxes all edges V-1 times, handling negative edge weights and detecting negative cycles.',
    complexity: { best: 'O(E)', average: 'O(V·E)', worst: 'O(V·E)', space: 'O(V)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'floyd-warshall',
    name: 'Floyd-Warshall',
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Shortest Path',
    engine: 'matrix-board',
    scene3d: 'matrix-3d',
    inputKind: 'none',
    description: 'All-pairs shortest path DP that considers each vertex k as an intermediate bridge.',
    complexity: { best: 'O(V³)', average: 'O(V³)', worst: 'O(V³)', space: 'O(V²)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'prims-mst',
    name: "Prim's MST",
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Minimum Spanning Tree',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'graph',
    description: 'Grows a Minimum Spanning Tree from a starting vertex by repeatedly picking the minimum-weight cut edge.',
    complexity: { best: 'O(E log V)', average: 'O(E log V)', worst: 'O(E log V)', space: 'O(V)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'kruskals-mst',
    name: "Kruskal's MST (DSU)",
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Minimum Spanning Tree',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'graph',
    description: 'Sorts edges by weight and adds each edge that connects two disjoint components via Union-Find.',
    complexity: { best: 'O(E log E)', average: 'O(E log E)', worst: 'O(E log E)', space: 'O(V)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'topological-sort',
    name: "Topological Sort (Kahn's)",
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Ordering & Structure',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'graph',
    description: 'Linearly orders a Directed Acyclic Graph (DAG) by repeatedly removing zero-indegree vertices.',
    complexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'scc',
    name: "Strongly Connected Components",
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Ordering & Structure',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'graph',
    description: "Kosaraju's two-pass DFS algorithm partitions a directed graph into maximal mutually reachable components.",
    complexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'ford-fulkerson',
    name: 'Network Flow (Ford-Fulkerson)',
    category: '3. Trees & Graph Algorithms',
    subCategory: 'Ordering & Structure',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'none',
    description: 'Finds maximum s-t flow by repeatedly pushing bottleneck flow along augmenting paths in the residual network.',
    complexity: { best: 'O(E)', average: 'O(V·E²)', worst: 'O(E·maxFlow)', space: 'O(V + E)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },

  // 4. CORE ALGORITHMIC PARADIGMS
  {
    id: 'activity-selection',
    name: 'Activity Selection',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Greedy Algorithms',
    engine: 'matrix-board',
    scene3d: 'greedy-3d',
    inputKind: 'none',
    description: 'Maximizes non-overlapping activities by greedily picking the activity with earliest finish time.',
    complexity: { best: 'O(n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'huffman-coding',
    name: 'Huffman Coding',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Greedy Algorithms',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'none',
    description: 'Builds an optimal prefix-free binary code tree by repeatedly merging the two lowest-frequency nodes.',
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'fractional-knapsack',
    name: 'Fractional Knapsack',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Greedy Algorithms',
    engine: 'matrix-board',
    scene3d: 'greedy-3d',
    inputKind: 'none',
    description: 'Maximizes profit by sorting items by value/weight ratio and taking whole items or fractions until full.',
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'job-sequencing',
    name: 'Job Sequencing with Deadlines',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Greedy Algorithms',
    engine: 'matrix-board',
    scene3d: null,
    inputKind: 'none',
    description: 'Processes jobs in descending profit order and assigns each to the latest available slot before its deadline.',
    complexity: { best: 'O(n log n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(n)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'knapsack-01',
    name: '0/1 Knapsack (DP)',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Dynamic Programming',
    engine: 'matrix-board',
    scene3d: 'matrix-3d',
    inputKind: 'dp-knapsack',
    description: 'Bottom-up DP table deciding whether to include or skip each indivisible item for maximum value within capacity W.',
    complexity: { best: 'O(n·W)', average: 'O(n·W)', worst: 'O(n·W)', space: 'O(n·W)' },
    defaultInput: { ...DEFAULT_SORT_INPUT, dpParamA: '7' },
  },
  {
    id: 'lcs',
    name: 'Longest Common Subsequence',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Dynamic Programming',
    engine: 'matrix-board',
    scene3d: 'matrix-3d',
    inputKind: 'dp-strings',
    description: 'Computes the longest subsequence common to two strings via a 2D recurrence table.',
    complexity: { best: 'O(m·n)', average: 'O(m·n)', worst: 'O(m·n)', space: 'O(m·n)' },
    defaultInput: { ...DEFAULT_SORT_INPUT, dpParamA: 'AGGTAB', dpParamB: 'GXTXAYB' },
  },
  {
    id: 'matrix-chain',
    name: 'Matrix Chain Multiplication',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Dynamic Programming',
    engine: 'matrix-board',
    scene3d: 'matrix-3d',
    inputKind: 'dp-chain',
    description: 'Finds the optimal parenthesization of matrix products to minimize total scalar multiplications.',
    complexity: { best: 'O(n³)', average: 'O(n³)', worst: 'O(n³)', space: 'O(n²)' },
    defaultInput: { ...DEFAULT_SORT_INPUT, array: [10, 30, 5, 60] },
  },
  {
    id: 'edit-distance',
    name: 'Edit Distance (Levenshtein)',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Dynamic Programming',
    engine: 'matrix-board',
    scene3d: 'matrix-3d',
    inputKind: 'dp-strings',
    description: 'Minimum insertions, deletions, and substitutions required to transform string A into string B.',
    complexity: { best: 'O(m·n)', average: 'O(m·n)', worst: 'O(m·n)', space: 'O(m·n)' },
    defaultInput: { ...DEFAULT_SORT_INPUT, dpParamA: 'KITTEN', dpParamB: 'SITTING' },
  },
  {
    id: 'coin-change',
    name: 'Coin Change (Min Coins)',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Dynamic Programming',
    engine: 'matrix-board',
    scene3d: 'matrix-3d',
    inputKind: 'dp-coin',
    description: 'Computes the minimum number of coins needed to make a target amount using 1D DP transitions.',
    complexity: { best: 'O(n·A)', average: 'O(n·A)', worst: 'O(n·A)', space: 'O(A)' },
    defaultInput: { ...DEFAULT_SORT_INPUT, array: [1, 3, 4], target: 6 },
  },
  {
    id: 'n-queens',
    name: 'N-Queens',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Backtracking',
    engine: 'matrix-board',
    scene3d: 'board-3d',
    inputKind: 'board-n',
    description: 'Places N queens on an N×N chessboard so no two share a row, column, or diagonal, backtracking on conflicts.',
    complexity: { best: 'O(N!)', average: 'O(N!)', worst: 'O(N!)', space: 'O(N)' },
    defaultInput: { ...DEFAULT_SORT_INPUT, boardSize: 4 },
  },
  {
    id: 'sudoku-solver',
    name: 'Sudoku Solver',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Backtracking',
    engine: 'matrix-board',
    scene3d: 'board-3d',
    inputKind: 'sudoku',
    description: 'Constraint-satisfaction backtracking on a 4×4 Sudoku grid ensuring unique digits per row, column, and sub-box.',
    complexity: { best: 'O(1)', average: 'O(9^m)', worst: 'O(9^m)', space: 'O(N²)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'graph-coloring',
    name: 'Graph Coloring (M-Coloring)',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Backtracking',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'none',
    description: 'Assigns up to M=3 colors to graph vertices so no adjacent vertices share a color, backtracking on conflicts.',
    complexity: { best: 'O(V)', average: 'O(m^V)', worst: 'O(m^V)', space: 'O(V)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'subset-sum',
    name: 'Subset Sum',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Backtracking',
    engine: 'matrix-board',
    scene3d: 'matrix-3d',
    inputKind: 'array-target',
    description: 'Determines whether a subset of integers sums exactly to a target value via DP/backtracking.',
    complexity: { best: 'O(n)', average: 'O(n·T)', worst: 'O(n·T)', space: 'O(n·T)' },
    defaultInput: { ...DEFAULT_SORT_INPUT, array: [3, 4, 5, 2], target: 9 },
  },
  {
    id: 'tsp-bnb',
    name: 'Travelling Salesman (B&B)',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Branch and Bound',
    engine: 'graph-tree',
    scene3d: 'graph-3d',
    inputKind: 'none',
    description: 'Explores Hamiltonian tour prefixes and prunes subtrees whose lower bound ≥ best tour found so far.',
    complexity: { best: 'O(N²)', average: 'O(N!)', worst: 'O(N!)', space: 'O(N!)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'knapsack-bnb',
    name: '0/1 Knapsack (Branch & Bound)',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Branch and Bound',
    engine: 'matrix-board',
    scene3d: 'bnb-tree-3d',
    inputKind: 'none',
    description: 'Uses fractional upper bounds in a decision tree to prune unpromising branches early.',
    complexity: { best: 'O(n)', average: 'O(2^n)', worst: 'O(2^n)', space: 'O(n)' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
  {
    id: 'complexity-reference',
    name: 'Complexity & Master Theorem',
    category: '4. Algorithmic Paradigms',
    subCategory: 'Complexity Reference',
    engine: 'complexity-ref',
    scene3d: 'complexity-3d',
    inputKind: 'none',
    description: 'Interactive reference covering Big-O / Ω / Θ, Master Theorem solver, Amortized Analysis, and P/NP reductions.',
    complexity: { best: 'O(1)', average: 'O(n log n)', worst: 'O(2^n)', space: 'Ref' },
    defaultInput: DEFAULT_SORT_INPUT,
  },
];

export function getAlgoMeta(algoId: string): AlgorithmMeta {
  return ALGORITHM_CATALOG.find((a) => a.id === algoId) ?? ALGORITHM_CATALOG[0];
}

export function generateFrames(algoId: string, input: AlgorithmInput): StepFrame[] {
  const arr = input.array && input.array.length > 0 ? input.array : DEFAULT_SORT_INPUT.array;
  const target = Number.isFinite(input.target) ? input.target : 23;

  switch (algoId) {
    // Sorting
    case 'bubble-sort':
      return generateBubbleSort(arr);
    case 'selection-sort':
      return generateSelectionSort(arr);
    case 'insertion-sort':
      return generateInsertionSort(arr);
    case 'merge-sort':
      return generateMergeSort(arr);
    case 'quick-sort':
      return generateQuickSort(arr);
    case 'heap-sort':
      return generateHeapSort(arr);
    case 'shell-sort':
      return generateShellSort(arr);
    case 'counting-sort':
      return generateCountingSort(arr);
    case 'radix-sort':
      return generateRadixSort(arr);
    case 'bucket-sort':
      return generateBucketSort(arr);
    case 'timsort':
      return generateTimsort(arr);
    case 'introsort':
      return generateIntrosort(arr);

    // Searching
    case 'linear-search':
      return generateLinearSearch(arr, target);
    case 'binary-search':
      return generateBinarySearch(arr, target);
    case 'jump-search':
      return generateJumpSearch(arr, target);
    case 'interpolation-search':
      return generateInterpolationSearch(arr, target);
    case 'exponential-search':
      return generateExponentialSearch(arr, target);
    case 'ternary-search':
      return generateTernarySearch(arr, target);

    // Hashing
    case 'hash-chaining':
      return generateHashTable(arr, 'chaining');
    case 'hash-linear':
      return generateHashTable(arr, 'linear');
    case 'hash-quadratic':
      return generateHashTable(arr, 'quadratic');
    case 'hash-double':
      return generateHashTable(arr, 'double');

    // String Matching
    case 'naive-string':
      return generateNaiveStringSearch(input.text, input.pattern);
    case 'kmp':
      return generateKMP(input.text, input.pattern);
    case 'rabin-karp':
      return generateRabinKarp(input.text, input.pattern);
    case 'boyer-moore':
      return generateBoyerMoore(input.text, input.pattern);

    // Trees & Graphs
    case 'bst-ops':
      return generateBSTOperations(arr, target);
    case 'tree-traversals':
      return generateTreeTraversals(arr);
    case 'bfs':
      return generateBFS(input.customEdges);
    case 'dfs':
      return generateDFS(input.customEdges);
    case 'iddfs':
      return generateIDDFS(input.customEdges);
    case 'best-first':
      return generateBestFirstOrAStar(false, input.customEdges);
    case 'a-star':
      return generateBestFirstOrAStar(true, input.customEdges);
    case 'dijkstra':
      return generateDijkstra(input.customEdges);
    case 'bellman-ford':
      return generateBellmanFord(input.customEdges);
    case 'floyd-warshall':
      return generateFloydWarshall();
    case 'prims-mst':
      return generatePrimsMST(input.customEdges);
    case 'kruskals-mst':
      return generateKruskalsMST(input.customEdges);
    case 'topological-sort':
      return generateTopologicalSort(input.customEdges);
    case 'scc':
      return generateSCC(input.customEdges);
    case 'ford-fulkerson':
      return generateFordFulkerson();

    // Paradigms
    case 'activity-selection':
      return generateActivitySelection();
    case 'huffman-coding':
      return generateHuffmanCoding();
    case 'fractional-knapsack':
      return generateFractionalKnapsack();
    case 'job-sequencing':
      return generateJobSequencing();
    case 'knapsack-01':
      return generateKnapsack01(input.dpParamA);
    case 'lcs':
      return generateLCS(input.dpParamA, input.dpParamB);
    case 'matrix-chain':
      return generateMatrixChain(arr);
    case 'edit-distance':
      return generateEditDistance(input.dpParamA, input.dpParamB);
    case 'coin-change':
      return generateCoinChange(arr, target);
    case 'n-queens':
      return generateNQueens(input.boardSize);
    case 'sudoku-solver':
      return generateSudokuSolver();
    case 'graph-coloring':
      return generateGraphColoring();
    case 'subset-sum':
      return generateSubsetSum(arr, target);
    case 'tsp-bnb':
      return generateTSPBranchAndBound();
    case 'knapsack-bnb':
      return generateKnapsackBranchAndBound();
    case 'complexity-reference':
      return [
        {
          state: { kind: 'complexity-ref' },
          activeIndices: [],
          pivotOrTargetIndices: [],
          swapOrRejectIndices: [],
          doneIndices: [],
          narration: 'Interactive Complexity Reference: explore asymptotic curves, Master Theorem, Amortized Analysis, and P/NP.',
          codeTag: 'ref',
          metrics: { comparisons: 0, writes: 0, auxSpace: 'Reference' },
        },
      ];
    default:
      return generateBubbleSort(arr);
  }
}
