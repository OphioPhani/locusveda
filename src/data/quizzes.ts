import { QuizQuestion } from '../types/algorithm';

export const QUIZ_BANK: Record<string, QuizQuestion[]> = {
  'bubble-sort': [
    {
      id: 'bs-1',
      question: 'What is the best-case time complexity of optimized Bubble Sort on an already-sorted array?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'],
      correctIndex: 0,
      explanation: 'With the early-exit swapped flag, Bubble Sort terminates after one pass of n-1 comparisons.',
    },
    {
      id: 'bs-2',
      question: 'Is Bubble Sort stable and in-place?',
      options: ['Stable and in-place', 'Unstable and in-place', 'Stable and O(n) extra space', 'Unstable and O(n) space'],
      correctIndex: 0,
      explanation: 'Adjacent swaps only occur on strict inequality (A[j] > A[j+1]), preserving relative order of equal keys in O(1) space.',
    },
  ],
  'selection-sort': [
    {
      id: 'ss-1',
      question: 'How many total swaps does Selection Sort perform in the worst case on n elements?',
      options: ['At most n - 1 swaps', 'O(n²) swaps', 'O(n log n) swaps', '2n swaps'],
      correctIndex: 0,
      explanation: 'Selection Sort performs at most one swap per outer pass, making it useful when writes are expensive.',
    },
    {
      id: 'ss-2',
      question: 'Why is standard Selection Sort unstable?',
      options: ['Long-distance swaps can jump an element past an equal key', 'It uses recursion', 'It requires extra memory', 'It compares from right to left'],
      correctIndex: 0,
      explanation: 'Swapping arr[i] with arr[minIdx] can move an equal earlier element behind a later duplicate.',
    },
  ],
  'insertion-sort': [
    {
      id: 'is-1',
      question: 'When does Insertion Sort perform in O(n) linear time?',
      options: ['When the array is already or nearly sorted', 'When the array is reversed', 'On random distinct integers', 'Never'],
      correctIndex: 0,
      explanation: 'If each element is already near its sorted slot, the inner while loop performs O(1) shifts per item.',
    },
    {
      id: 'is-2',
      question: 'Why do Timsort and Introsort use Insertion Sort on tiny subarrays?',
      options: ['Low constant overhead and cache locality beat divide-and-conquer for small n', 'It has O(log n) worst case', 'It uses O(n) auxiliary space', 'It works without comparisons'],
      correctIndex: 0,
      explanation: 'For n ≤ 16–32, Insertion Sort has minimal instruction overhead and sequential cache access.',
    },
  ],
  'merge-sort': [
    {
      id: 'ms-1',
      question: 'What is the worst-case time and auxiliary space complexity of array Merge Sort?',
      options: ['O(n log n) time, O(n) space', 'O(n²) time, O(1) space', 'O(n log n) time, O(1) space', 'O(n) time, O(n) space'],
      correctIndex: 0,
      explanation: 'Merge Sort always splits evenly into log n levels and uses a temporary buffer of size O(n) to merge.',
    },
    {
      id: 'ms-2',
      question: 'Is standard Merge Sort stable?',
      options: ['Yes, when picking left element on ties (L[i] <= R[j])', 'No, never', 'Only on linked lists', 'Only for distinct elements'],
      correctIndex: 0,
      explanation: 'Breaking ties in favor of the left subarray preserves original relative ordering.',
    },
  ],
  'quick-sort': [
    {
      id: 'qs-1',
      question: 'When does Quick Sort degrade to O(n²) worst-case time?',
      options: ['When the pivot consistently lands at an extreme (min or max)', 'When all elements are distinct and random', 'When using O(n) extra space', 'Never'],
      correctIndex: 0,
      explanation: 'Unbalanced partitions of size 0 and n-1 create n recursion levels, summing to O(n²).',
    },
    {
      id: 'qs-2',
      question: 'What is the average auxiliary space complexity of in-place Quick Sort?',
      options: ['O(log n) call stack', 'O(1)', 'O(n)', 'O(n log n)'],
      correctIndex: 0,
      explanation: 'Recursion depth averages O(log n) frames on the call stack.',
    },
  ],
  'heap-sort': [
    {
      id: 'hs-1',
      question: 'What is the time complexity of building a Max-Heap bottom-up from an unsorted array?',
      options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(n²)'],
      correctIndex: 0,
      explanation: 'Bottom-up heapify visits most nodes near the leaves with small heights, summing to linear O(n) work.',
    },
    {
      id: 'hs-2',
      question: 'Does Heap Sort guarantee O(n log n) worst-case time in O(1) auxiliary space?',
      options: ['Yes', 'No, worst case is O(n²)', 'No, space is O(n)', 'Only on sorted arrays'],
      correctIndex: 0,
      explanation: 'Heap Sort is strictly in-place O(1) space and worst-case O(n log n), though not stable.',
    },
  ],
  'shell-sort': [
    {
      id: 'sh-1',
      question: 'Shell Sort is a generalization of which sorting algorithm?',
      options: ['Insertion Sort', 'Merge Sort', 'Selection Sort', 'Radix Sort'],
      correctIndex: 0,
      explanation: 'Shell Sort runs gapped Insertion Sort passes, ending with gap = 1.',
    },
    {
      id: 'sh-2',
      question: 'Why does Shell Sort outperform Insertion Sort on medium arrays?',
      options: ['Large gaps move far-away elements quickly in a single swap', 'It uses O(n) extra memory', 'It is stable', 'It avoids comparisons'],
      correctIndex: 0,
      explanation: 'Gapped passes partially sort the array so the final gap=1 Insertion pass does very few shifts.',
    },
  ],
  'counting-sort': [
    {
      id: 'cs-1',
      question: 'Why can Counting Sort beat the Ω(n log n) comparison lower bound?',
      options: ['It never compares keys; it indexes directly by integer key value', 'It uses a Min-Heap', 'It splits by pivot', 'It runs in O(1) space'],
      correctIndex: 0,
      explanation: 'The Ω(n log n) bound only applies to comparison-based sorts; Counting Sort uses direct key addressing.',
    },
    {
      id: 'cs-2',
      question: 'When is Counting Sort impractical?',
      options: ['When key range k is huge compared to n (e.g., 64-bit integers)', 'When there are duplicate keys', 'When stability is needed', 'When n is large and k is small'],
      correctIndex: 0,
      explanation: 'Space and time scale with O(n + k), so huge k wastes memory and time.',
    },
  ],
  'radix-sort': [
    {
      id: 'rs-1',
      question: 'Why must the per-digit subroutine inside LSD Radix Sort be stable?',
      options: ['To preserve ordering established by less significant digits', 'To save memory', 'To handle negative numbers', 'To run in O(1) time'],
      correctIndex: 0,
      explanation: 'If digit passes were unstable, ties at higher digits would scramble the lower-digit order.',
    },
    {
      id: 'rs-2',
      question: 'What is the time complexity of Radix Sort for n integers with d digits in base b?',
      options: ['O(d(n + b))', 'O(n log n)', 'O(n²)', 'O(b^d)'],
      correctIndex: 0,
      explanation: 'Each of the d passes runs Counting Sort in O(n + b) time.',
    },
  ],
  'bucket-sort': [
    {
      id: 'bk-1',
      question: 'Under what input assumption does Bucket Sort achieve O(n) average time?',
      options: ['Uniformly distributed inputs across the range', 'Reversed inputs', 'All identical elements', 'Exponentially skewed inputs'],
      correctIndex: 0,
      explanation: 'Uniform distribution ensures O(1) expected items per bucket.',
    },
    {
      id: 'bk-2',
      question: 'What happens in the worst case if all elements land in a single bucket?',
      options: ['Complexity falls back to the inner bucket sort (e.g., O(n²))', 'It crashes', 'It stays O(n)', 'It becomes O(log n)'],
      correctIndex: 0,
      explanation: 'Sorting one bucket of size n dominates the runtime.',
    },
  ],
  'timsort': [
    {
      id: 'tm-1',
      question: 'Which two algorithms does Timsort combine?',
      options: ['Insertion Sort + Merge Sort', 'Quick Sort + Heap Sort', 'Radix Sort + Bubble Sort', 'Selection Sort + Counting Sort'],
      correctIndex: 0,
      explanation: 'Timsort sorts small runs with Insertion Sort (or detects natural runs) and merges them.',
    },
    {
      id: 'tm-2',
      question: 'What is Timsort’s worst-case time complexity?',
      options: ['O(n log n)', 'O(n²)', 'O(n)', 'O(n log² n)'],
      correctIndex: 0,
      explanation: 'Balanced run merging guarantees O(n log n) worst-case performance while being O(n) on sorted data.',
    },
  ],
  'introsort': [
    {
      id: 'in-1',
      question: 'Why does Introsort switch from Quicksort to Heapsort when recursion depth exceeds 2·log₂(n)?',
      options: ['To prevent Quicksort’s O(n²) worst-case time', 'To make the sort stable', 'To reduce space to O(0)', 'To avoid comparisons'],
      correctIndex: 0,
      explanation: 'Heapsort guarantees O(n log n) worst-case time and O(1) extra space.',
    },
    {
      id: 'in-2',
      question: 'Which standard library famously uses Introsort?',
      options: ['C++ std::sort', 'Python list.sort', 'Java Arrays.sort(Object[])', 'SQL ORDER BY'],
      correctIndex: 0,
      explanation: 'C++ std::sort uses Introsort, whereas Python and Java object sort use Timsort.',
    },
  ],
  'linear-search': [
    {
      id: 'ls-1',
      question: 'Does Linear Search require the input array to be sorted?',
      options: ['No, it works on any unsorted sequence', 'Yes, ascending only', 'Yes, distinct only', 'Only for strings'],
      correctIndex: 0,
      explanation: 'Linear Search checks every element sequentially regardless of order.',
    },
    {
      id: 'ls-2',
      question: 'What is the worst-case number of comparisons for Linear Search on n items?',
      options: ['n', 'log₂(n)', '√n', '1'],
      correctIndex: 0,
      explanation: 'When the target is absent or at the last index, all n elements are inspected.',
    },
  ],
  'binary-search': [
    {
      id: 'bin-1',
      question: 'What precondition is mandatory for Binary Search?',
      options: ['The array must be sorted (monotonic)', 'All elements must be positive', 'Length must be a power of 2', 'No duplicate elements allowed'],
      correctIndex: 0,
      explanation: 'Discarding half the array relies on sorted order.',
    },
    {
      id: 'bin-2',
      question: 'Why is `lo + Math.floor((hi - lo) / 2)` preferred over `(lo + hi) / 2` in C/Java?',
      options: ['Prevents signed integer overflow when lo + hi exceeds INT_MAX', 'It is faster', 'It handles unsorted arrays', 'It avoids recursion'],
      correctIndex: 0,
      explanation: 'Subtracting first keeps intermediate sums within integer bounds.',
    },
  ],
  'jump-search': [
    {
      id: 'js-1',
      question: 'What is the optimal fixed block jump size m for Jump Search on n sorted elements?',
      options: ['√n', 'n / 2', 'log₂(n)', 'n / 4'],
      correctIndex: 0,
      explanation: 'Minimizing (n/m + m) yields m = √n and total O(√n) time.',
    },
    {
      id: 'js-2',
      question: 'When can Jump Search beat Binary Search?',
      options: ['When jumping backward is costly (e.g., sequential storage) — Jump Search steps back at most once', 'Never', 'On unsorted arrays', 'When n < 3'],
      correctIndex: 0,
      explanation: 'Jump Search moves forward until overshooting, then scans forward inside one block.',
    },
  ],
  'interpolation-search': [
    {
      id: 'int-1',
      question: 'On uniformly distributed sorted keys, what is Interpolation Search’s average time complexity?',
      options: ['O(log log n)', 'O(log n)', 'O(√n)', 'O(1)'],
      correctIndex: 0,
      explanation: 'Proportional probing homes in dramatically faster than binary halving on uniform data.',
    },
    {
      id: 'int-2',
      question: 'What is the worst-case time complexity of Interpolation Search?',
      options: ['O(n)', 'O(log n)', 'O(√n)', 'O(log log n)'],
      correctIndex: 0,
      explanation: 'Exponentially skewed values can cause the probe to advance by only 1 index per step.',
    },
  ],
  'exponential-search': [
    {
      id: 'exp-1',
      question: 'What makes Exponential Search ideal for unbounded or infinite sorted streams?',
      options: ['It finds an upper bound without knowing array length upfront, in O(log i)', 'It sorts the stream', 'It uses O(n) memory', 'It checks backwards'],
      correctIndex: 0,
      explanation: 'Doubling indices 1, 2, 4, ... locates the target bracket near index i in O(log i).',
    },
    {
      id: 'exp-2',
      question: 'Which search runs inside the bracket [bound/2 .. bound]?',
      options: ['Binary Search', 'Bubble Sort', 'Hashing', 'Ternary Sort'],
      correctIndex: 0,
      explanation: 'Once the range is bracketed, standard Binary Search finishes in O(log i).',
    },
  ],
  'ternary-search': [
    {
      id: 'ter-1',
      question: 'How many comparisons per iteration does Ternary Search perform vs Binary Search?',
      options: ['2 comparisons per iteration (eliminates 2/3, slower constant than Binary)', '1 comparison', '3 comparisons', '0 comparisons'],
      correctIndex: 0,
      explanation: '2·log₃(n) ≈ 1.26·log₂(n) comparisons, making Binary Search faster for array lookup; Ternary shines on unimodal function extrema.',
    },
    {
      id: 'ter-2',
      question: 'What is the primary real-world use of Ternary Search?',
      options: ['Finding the maximum/minimum of a unimodal function', 'Sorting strings', 'Graph shortest path', 'Hashing'],
      correctIndex: 0,
      explanation: 'Comparing f(mid1) and f(mid2) safely narrows unimodal optimization intervals.',
    },
  ],
  'hash-chaining': [
    {
      id: 'hc-1',
      question: 'With load factor α = n / m and uniform hashing, what is expected lookup time with chaining?',
      options: ['O(1 + α)', 'O(log n)', 'O(n²)', 'O(m)'],
      correctIndex: 0,
      explanation: 'Each slot chain holds α elements on average.',
    },
    {
      id: 'hc-2',
      question: 'Can Separate Chaining store more than m keys in an m-slot table?',
      options: ['Yes, chains grow dynamically beyond m', 'No, table fills at m', 'Only if m is even', 'Only with double hashing'],
      correctIndex: 0,
      explanation: 'Unlike open addressing, linked lists per bucket have no hard capacity of m.',
    },
  ],
  'hash-linear': [
    {
      id: 'hl-1',
      question: 'What clustering issue affects Linear Probing?',
      options: ['Primary clustering — contiguous occupied runs grow longer and slow probes', 'Stack overflow', 'Infinite recursion', 'Negative indices'],
      correctIndex: 0,
      explanation: 'Adjacent collisions merge into long occupied blocks.',
    },
    {
      id: 'hl-2',
      question: 'Why must deleted slots in open addressing be marked as tombstones instead of empty?',
      options: ['Clearing to empty would break probe chains for keys inserted later', 'To save RAM', 'To sort keys', 'No reason'],
      correctIndex: 0,
      explanation: 'Lookup stops at the first truly empty slot, so deleted intermediate slots need a tombstone.',
    },
  ],
  'hash-quadratic': [
    {
      id: 'hq-1',
      question: 'Quadratic Probing eliminates primary clustering, but what milder clustering remains?',
      options: ['Secondary clustering (keys with the same initial hash follow the same probe sequence)', 'Tertiary clustering', 'Zero clustering', 'Heap clustering'],
      correctIndex: 0,
      explanation: 'Because probe offset i² depends only on i, identical h1(k) values collide identically.',
    },
    {
      id: 'hq-2',
      question: 'With prime table size m and load factor α < 0.5, Quadratic Probing guarantees:',
      options: ['An empty slot will always be found', 'O(n) worst case every time', 'Zero collisions', 'Automatic rehashing'],
      correctIndex: 0,
      explanation: 'Classic theorem: first m/2 quadratic offsets mod prime m are all distinct.',
    },
  ],
  'hash-double': [
    {
      id: 'hd-1',
      question: 'Why does Double Hashing avoid both primary and secondary clustering?',
      options: ['Its probe step h2(k) depends on the key itself', 'It uses two separate tables', 'It sorts keys', 'It uses chaining'],
      correctIndex: 0,
      explanation: 'Keys colliding at h1(k) still receive different step sizes h2(k).',
    },
    {
      id: 'hd-2',
      question: 'What must never happen for h2(k) in Double Hashing?',
      options: ['h2(k) must never evaluate to 0', 'h2(k) must be even', 'h2(k) must equal h1(k)', 'h2(k) must be negative'],
      correctIndex: 0,
      explanation: 'A step size of 0 would probe the exact same slot infinitely.',
    },
  ],
  'naive-string': [
    {
      id: 'ns-1',
      question: 'What is the worst-case time complexity of Naive Pattern Matching (text len n, pattern len m)?',
      options: ['O(n · m)', 'O(n + m)', 'O(log n)', 'O(n²)'],
      correctIndex: 0,
      explanation: 'E.g. text "AAAA...AB" and pattern "AAAB" matches m-1 chars at every shift.',
    },
    {
      id: 'ns-2',
      question: 'How much auxiliary space does Naive String Matching require?',
      options: ['O(1)', 'O(m)', 'O(n)', 'O(n·m)'],
      correctIndex: 0,
      explanation: 'No preprocessing table is constructed.',
    },
  ],
  'kmp': [
    {
      id: 'kmp-1',
      question: 'What does lps[j] store in KMP?',
      options: ['Length of the longest proper prefix of pattern[0..j] that is also a suffix', 'Last index of character j', 'Hash of pattern', 'Text length'],
      correctIndex: 0,
      explanation: 'LPS lets KMP reuse already-matched prefix characters on mismatch.',
    },
    {
      id: 'kmp-2',
      question: 'What is KMP’s guaranteed worst-case time complexity?',
      options: ['O(n + m)', 'O(n · m)', 'O(n log m)', 'O(m²)'],
      correctIndex: 0,
      explanation: 'The text pointer i never moves backward, giving strictly linear O(n + m) time.',
    },
  ],
  'rabin-karp': [
    {
      id: 'rk-1',
      question: 'What is a "spurious hit" in Rabin-Karp?',
      options: ['When window hash equals pattern hash, but characters actually differ', 'When hash overflows', 'When pattern is empty', 'When no match exists'],
      correctIndex: 0,
      explanation: 'Modular hash collisions require explicit character verification on hash hits.',
    },
    {
      id: 'rk-2',
      question: 'Why does Rabin-Karp update the window hash in O(1) time?',
      options: ['Rolling hash subtracts outgoing char and adds incoming char', 'It caches all substrings', 'It uses KMP LPS', 'It skips half the text'],
      correctIndex: 0,
      explanation: 'Polynomial hashing allows sliding the window in constant arithmetic operations.',
    },
  ],
  'boyer-moore': [
    {
      id: 'bm-1',
      question: 'In which direction does Boyer-Moore compare characters inside a pattern alignment?',
      options: ['Right-to-left (from pattern[m-1] down to 0)', 'Left-to-right', 'Middle-out', 'Random'],
      correctIndex: 0,
      explanation: 'Mismatches near the right end allow jumping the whole pattern forward.',
    },
    {
      id: 'bm-2',
      question: 'What is Boyer-Moore’s best-case sublinear time complexity?',
      options: ['O(n / m)', 'O(n · m)', 'O(n²)', 'O(m!)'],
      correctIndex: 0,
      explanation: 'When text characters do not appear in the pattern, it skips m characters per step.',
    },
  ],
};

// Provide clean domain-specific quizzes for all remaining graph & paradigm IDs
const EXTRA_QUIZZES: Record<string, QuizQuestion[]> = {
  'bst-ops': [
    {
      id: 'bst-1',
      question: 'What is the worst-case height and search time of an unbalanced BST?',
      options: ['O(n) when inserted in sorted order (skewed tree)', 'Always O(log n)', 'O(1)', 'O(n log n)'],
      correctIndex: 0,
      explanation: 'Sorted insertions produce a degenerate linked-list-shaped tree of height n.',
    },
    {
      id: 'bst-2',
      question: 'Which traversal of a BST yields keys in sorted ascending order?',
      options: ['Inorder', 'Preorder', 'Postorder', 'Level-order'],
      correctIndex: 0,
      explanation: 'Left < Root < Right matches Inorder (Left, Root, Right).',
    },
  ],
  'tree-traversals': [
    {
      id: 'tt-1',
      question: 'Which traversal visits Root first before Left and Right subtrees?',
      options: ['Preorder', 'Inorder', 'Postorder', 'Reverse Inorder'],
      correctIndex: 0,
      explanation: 'Preorder (NLR) processes the node before recursing, useful for tree serialization.',
    },
    {
      id: 'tt-2',
      question: 'Which traversal is ideal for deleting/freeing a tree bottom-up?',
      options: ['Postorder', 'Preorder', 'Inorder', 'BFS'],
      correctIndex: 0,
      explanation: 'Postorder (LRN) frees children before freeing the parent node.',
    },
  ],
  'bfs': [
    {
      id: 'bfs-1',
      question: 'Which data structure powers Breadth-First Search?',
      options: ['FIFO Queue', 'LIFO Stack', 'Min-Heap', 'Disjoint Set'],
      correctIndex: 0,
      explanation: 'A FIFO queue guarantees vertices are visited in non-decreasing edge distance from start.',
    },
    {
      id: 'bfs-2',
      question: 'Does BFS guarantee the shortest path (fewest edges) in an unweighted graph?',
      options: ['Yes', 'No, only DFS does', 'Only on DAGs', 'Only on trees'],
      correctIndex: 0,
      explanation: 'Level-by-level expansion discovers each vertex at its minimum hop distance.',
    },
  ],
  'dfs': [
    {
      id: 'dfs-1',
      question: 'Which data structure does DFS implicitly or explicitly use?',
      options: ['Stack (call stack or explicit stack)', 'Queue', 'Priority Queue', 'Hash Map'],
      correctIndex: 0,
      explanation: 'Backtracking along the deepest path uses LIFO ordering.',
    },
    {
      id: 'dfs-2',
      question: 'What is the time complexity of DFS on an adjacency-list graph with V vertices and E edges?',
      options: ['O(V + E)', 'O(V²)', 'O(V · E)', 'O(E log V)'],
      correctIndex: 0,
      explanation: 'Every vertex and every adjacency edge is examined O(1) times.',
    },
  ],
  'iddfs': [
    {
      id: 'id-1',
      question: 'What advantage does IDDFS have over BFS on deep search trees with branching factor b?',
      options: ['O(d) space instead of O(b^d) space, while still finding shallowest goal', 'Zero comparisons', 'Works without recursion', 'Finds MST'],
      correctIndex: 0,
      explanation: 'IDDFS retains DFS’s linear depth memory while achieving BFS’s completeness and depth optimality.',
    },
    {
      id: 'id-2',
      question: 'Does repeating shallow depths make IDDFS asymptotically slower than BFS?',
      options: ['No, the bottom level dominates exponential trees, keeping O(b^d) time', 'Yes, O(d · b^d)', 'Yes, O(n²)', 'Only for b = 1'],
      correctIndex: 0,
      explanation: 'For branching factor b ≥ 2, the final depth accounts for the majority of expanded nodes.',
    },
  ],
  'best-first': [
    {
      id: 'bf-1',
      question: 'How does Greedy Best-First Search prioritize open nodes?',
      options: ['By heuristic h(n) alone', 'By g(n) alone', 'By f(n) = g(n) + h(n)', 'FIFO'],
      correctIndex: 0,
      explanation: 'Greedy Best-First ignores path cost so far g(n) and expands lowest h(n).',
    },
    {
      id: 'bf-2',
      question: 'Is Greedy Best-First Search guaranteed to find the shortest path?',
      options: ['No, it can be misled by low h(n) down a longer path', 'Yes, always', 'Yes if h > 0', 'Only on cyclic graphs'],
      correctIndex: 0,
      explanation: 'Ignoring g(n) means it is not optimal; A* adds g(n) to fix this.',
    },
  ],
  'a-star': [
    {
      id: 'as-1',
      question: 'What condition on heuristic h(n) guarantees A* finds an optimal shortest path?',
      options: ['Admissible (never overestimates true remaining cost to goal)', 'Always 0', 'Larger than edge weights', 'Negative'],
      correctIndex: 0,
      explanation: 'An admissible heuristic ensures f(n) = g(n) + h(n) never exceeds the true optimal path cost through n.',
    },
    {
      id: 'as-2',
      question: 'If h(n) = 0 for all nodes, A* reduces to which algorithm?',
      options: ["Dijkstra's Algorithm", 'DFS', 'Kruskal', 'Bellman-Ford'],
      correctIndex: 0,
      explanation: 'With h(n) = 0, f(n) = g(n), which is exact uniform-cost / Dijkstra.',
    },
  ],
  'dijkstra': [
    {
      id: 'dj-1',
      question: 'When can Dijkstra’s greedy choice fail to produce the shortest path?',
      options: ['When the graph contains negative edge weights', 'When the graph is disconnected', 'When edges have equal weights', 'When V > 10'],
      correctIndex: 0,
      explanation: 'A finalized node could later be improved via a negative-weight edge.',
    },
    {
      id: 'dj-2',
      question: 'What is Dijkstra’s complexity using a binary min-heap on adjacency lists?',
      options: ['O((V + E) log V)', 'O(V³)', 'O(V · E)', 'O(V + E)'],
      correctIndex: 0,
      explanation: 'Up to E decrease-key/push operations and V extract-mins take O((V + E) log V).',
    },
  ],
  'bellman-ford': [
    {
      id: 'bmf-1',
      question: 'Why does Bellman-Ford relax all edges exactly V - 1 times?',
      options: ['A simple shortest path has at most V - 1 edges', 'There are V - 1 vertices', 'To sort the edges', 'To build an MST'],
      correctIndex: 0,
      explanation: 'Each pass extends shortest paths by at least one more edge.',
    },
    {
      id: 'bmf-2',
      question: 'How does Bellman-Ford detect a negative-weight cycle?',
      options: ['Run a V-th pass; if any edge still relaxes, a negative cycle exists', 'Check if any edge < 0', 'Run BFS', 'Use Union-Find'],
      correctIndex: 0,
      explanation: 'Any further improvement after V - 1 passes proves an infinitely reducible cycle.',
    },
  ],
  'floyd-warshall': [
    {
      id: 'fw-1',
      question: 'What problem does Floyd-Warshall solve?',
      options: ['All-Pairs Shortest Paths', 'Single-Source Shortest Path only', 'Minimum Spanning Tree', 'Maximum Flow'],
      correctIndex: 0,
      explanation: 'Computes shortest distance between every pair (i, j) in O(V³) time.',
    },
    {
      id: 'fw-2',
      question: 'In the triple loop `for k, for i, for j`, why must `k` be the outermost loop?',
      options: ['Subproblems dp[i][j] using intermediates {0..k-1} must finish before using vertex k', 'For cache speed only', 'It can be innermost', 'No reason'],
      correctIndex: 0,
      explanation: 'k indexes the DP stage (set of allowed intermediate vertices).',
    },
  ],
  'prims-mst': [
    {
      id: 'pm-1',
      question: 'How does Prim’s algorithm grow the Minimum Spanning Tree?',
      options: ['From one vertex, repeatedly adding the cheapest edge crossing the cut', 'Sorting all edges globally', 'Running Floyd-Warshall', 'Using BFS only'],
      correctIndex: 0,
      explanation: 'Prim’s maintains a single connected tree component and expands it greedily.',
    },
    {
      id: 'pm-2',
      question: 'How many edges are in a spanning tree of a connected graph with V vertices?',
      options: ['V - 1', 'V', 'E - 1', '2V'],
      correctIndex: 0,
      explanation: 'Any tree on V vertices has exactly V - 1 edges.',
    },
  ],
  'kruskals-mst': [
    {
      id: 'km-1',
      question: 'Which data structure lets Kruskal’s check for cycles in near-O(1) amortized time?',
      options: ['Disjoint Set Union (Union-Find with path compression)', 'Stack', 'Queue', 'Trie'],
      correctIndex: 0,
      explanation: 'find(u) == find(v) detects cycles in O(α(V)) amortized time.',
    },
    {
      id: 'km-2',
      question: 'What dominates Kruskal’s runtime on E edges?',
      options: ['Sorting the E edges in O(E log E)', 'Union-Find', 'BFS', 'Printing'],
      correctIndex: 0,
      explanation: 'Sorting edges takes O(E log E) ≈ O(E log V).',
    },
  ],
  'topological-sort': [
    {
      id: 'ts-1',
      question: 'Which class of graphs admits a valid Topological Ordering?',
      options: ['Directed Acyclic Graphs (DAGs)', 'All undirected graphs', 'Graphs with cycles', 'Complete graphs'],
      correctIndex: 0,
      explanation: 'Any directed cycle creates a circular dependency with no valid linear order.',
    },
    {
      id: 'ts-2',
      question: "How does Kahn's algorithm detect a cycle?",
      options: ['Fewer than V vertices are output before the zero-indegree queue empties', 'Queue grows infinitely', 'Indegrees become negative', 'DFS depth is 0'],
      correctIndex: 0,
      explanation: 'Nodes inside or reachable from a cycle never reach indegree 0.',
    },
  ],
  'scc': [
    {
      id: 'scc-1',
      question: 'What defines a Strongly Connected Component (SCC) in a directed graph?',
      options: ['Every vertex in the component can reach every other vertex in it', 'No edges exist', 'Undirected connectivity only', 'Indegree is 0'],
      correctIndex: 0,
      explanation: 'Mutual reachability u ↝ v and v ↝ u partitions a digraph into SCCs.',
    },
    {
      id: 'scc-2',
      question: 'Why does Kosaraju’s algorithm transpose the graph in Pass 2?',
      options: ['Reversing edges prevents Pass 2 DFS from leaking into downstream SCCs', 'To double edge count', 'To remove self-loops', 'To find shortest paths'],
      correctIndex: 0,
      explanation: 'Popping highest finish-time vertices on G^T isolates source-like SCCs cleanly.',
    },
  ],
  'ford-fulkerson': [
    {
      id: 'ff-1',
      question: 'What theorem states that max s-t flow equals min s-t cut capacity?',
      options: ['Max-Flow Min-Cut Theorem', 'Master Theorem', 'Bayes Theorem', 'Pigeonhole Principle'],
      correctIndex: 0,
      explanation: 'When no augmenting path remains in the residual graph, reachable vs non-reachable nodes form a minimum cut.',
    },
    {
      id: 'ff-2',
      question: 'Why are backward (residual) edges included in the residual graph?',
      options: ['To allow cancelling/rerouting previously pushed flow', 'To create cycles', 'To double capacity', 'Only for undirected graphs'],
      correctIndex: 0,
      explanation: 'Backward residual edges undo suboptimal earlier flow choices.',
    },
  ],
};

const PARADIGM_QUIZZES: Record<string, QuizQuestion[]> = {
  'activity-selection': [
    {
      id: 'as-q1',
      question: 'Which greedy criterion produces the maximum number of compatible activities?',
      options: ['Earliest finish time', 'Shortest duration', 'Earliest start time', 'Fewest conflicts'],
      correctIndex: 0,
      explanation: 'Finishing earliest leaves maximum remaining time for subsequent activities.',
    },
    {
      id: 'as-q2',
      question: 'What is the time complexity if activities are not pre-sorted?',
      options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(2^n)'],
      correctIndex: 0,
      explanation: 'Sorting by finish time takes O(n log n), followed by an O(n) scan.',
    },
  ],
  'huffman-coding': [
    {
      id: 'hf-q1',
      question: 'Why are Huffman codes guaranteed to be prefix-free?',
      options: ['All characters reside strictly at leaf nodes', 'Codes have equal length', 'Frequencies are sorted', 'Tree depth is 2'],
      correctIndex: 0,
      explanation: 'No leaf path can be a prefix of another leaf path in a binary tree.',
    },
    {
      id: 'hf-q2',
      question: 'Which data structure gives O(n log n) Huffman tree construction?',
      options: ['Min-Heap / Priority Queue', 'Hash Table', 'Stack', 'Adjacency Matrix'],
      correctIndex: 0,
      explanation: 'Extracting two minimum frequencies and inserting their sum takes O(log n) per merge.',
    },
  ],
  'fractional-knapsack': [
    {
      id: 'fk-q1',
      question: 'Why does the greedy Value/Weight ratio work for Fractional Knapsack but NOT 0/1 Knapsack?',
      options: ['Fractional allows filling every unit of remaining capacity seamlessly', '0/1 has negative weights', 'Fractional has O(n²) complexity', 'Greedy works for both'],
      correctIndex: 0,
      explanation: 'In 0/1 Knapsack, indivisible items can leave wasted capacity gaps.',
    },
    {
      id: 'fk-q2',
      question: 'What is the time complexity of Fractional Knapsack?',
      options: ['O(n log n)', 'O(n · W)', 'O(2^n)', 'O(n²)'],
      correctIndex: 0,
      explanation: 'Sorting by value/weight ratio dominates in O(n log n).',
    },
  ],
  'job-sequencing': [
    {
      id: 'jq-q1',
      question: 'Why is each job placed in the LATEST available slot ≤ its deadline?',
      options: ['To keep earlier time slots free for tighter-deadline jobs', 'To increase runtime', 'To sort by deadline', 'No reason'],
      correctIndex: 0,
      explanation: 'Deferring a job as late as possible preserves flexibility for earlier deadlines.',
    },
    {
      id: 'jq-q2',
      question: 'In what order are jobs processed?',
      options: ['Descending by profit', 'Ascending by deadline', 'Alphabetical', 'FIFO'],
      correctIndex: 0,
      explanation: 'Greedy choice prioritizes highest-profit jobs first.',
    },
  ],
  'knapsack-01': [
    {
      id: 'k01-q1',
      question: 'Why is O(n · W) called pseudo-polynomial rather than polynomial?',
      options: ['W is a numeric value whose magnitude is exponential in its bit length log₂(W)', 'It uses recursion', 'It is O(n²)', 'It is randomized'],
      correctIndex: 0,
      explanation: 'Doubling the bits of W squares the runtime.',
    },
    {
      id: 'k01-q2',
      question: 'What are the two subproblem choices for item i at capacity c?',
      options: ['Skip item (dp[i-1][c]) or Take item (v[i-1] + dp[i-1][c - w[i-1]])', 'Take half item', 'Sort items', 'Drop capacity'],
      correctIndex: 0,
      explanation: 'The max of excluding vs including item i defines the optimal substructure.',
    },
  ],
  'lcs': [
    {
      id: 'lcs-q1',
      question: 'Difference between Longest Common Subsequence (LCS) and Longest Common Substring?',
      options: ['Subsequence need not be contiguous; substring must be contiguous', 'They are identical', 'Substring can skip characters', 'LCS requires sorted strings'],
      correctIndex: 0,
      explanation: 'Subsequences preserve order while allowing gaps.',
    },
    {
      id: 'lcs-q2',
      question: 'When A[i-1] != B[j-1], what is the LCS recurrence?',
      options: ['max(dp[i-1][j], dp[i][j-1])', '1 + dp[i-1][j-1]', '0', 'min(dp[i-1][j], dp[i][j-1])'],
      correctIndex: 0,
      explanation: 'We drop the last char of A or B and take the longer common subsequence.',
    },
  ],
  'matrix-chain': [
    {
      id: 'mc-q1',
      question: 'What is the cost (scalar multiplications) of multiplying an (a × b) matrix by a (b × c) matrix?',
      options: ['a · b · c', 'a + b + c', 'a · c', 'b²'],
      correctIndex: 0,
      explanation: 'Each of the a·c output entries performs b multiplications.',
    },
    {
      id: 'mc-q2',
      question: 'What is the time and space complexity of Matrix Chain Multiplication DP?',
      options: ['O(n³) time, O(n²) space', 'O(n²) time, O(n) space', 'O(n log n) time', 'O(2^n) time'],
      correctIndex: 0,
      explanation: 'O(n²) subproblems each iterate over O(n) split points k.',
    },
  ],
  'edit-distance': [
    {
      id: 'ed-q1',
      question: 'Which three operations correspond to dp[i][j-1], dp[i-1][j], and dp[i-1][j-1]?',
      options: ['Insert, Delete, Replace', 'Swap, Sort, Hash', 'Push, Pop, Peek', 'Split, Merge, Copy'],
      correctIndex: 0,
      explanation: 'Moving right inserts, moving down deletes, moving diagonally replaces (if unequal).',
    },
    {
      id: 'ed-q2',
      question: 'What is dp[i][0] in the Edit Distance table?',
      options: ['i (cost of deleting all i characters)', '0', '1', '∞'],
      correctIndex: 0,
      explanation: 'Transforming a length-i string to empty requires i deletions.',
    },
  ],
  'coin-change': [
    {
      id: 'cc-q1',
      question: 'Does the greedy largest-coin-first strategy always solve minimum Coin Change?',
      options: ['No (e.g., coins [1, 3, 4] for amount 6: greedy takes 4+1+1=3, DP takes 3+3=2)', 'Yes always', 'Only for prime coins', 'Never'],
      correctIndex: 0,
      explanation: 'Arbitrary coin denominations require DP to guarantee optimality.',
    },
    {
      id: 'cc-q2',
      question: 'What is the space complexity of 1D Coin Change DP for target amount A?',
      options: ['O(A)', 'O(n · A)', 'O(1)', 'O(2^A)'],
      correctIndex: 0,
      explanation: 'Only a 1D array dp[0..A] is needed.',
    },
  ],
  'n-queens': [
    {
      id: 'nq-q1',
      question: 'How does N-Queens prune invalid partial boards early?',
      options: ['Checks column and diagonal attacks before recursing to row + 1', 'Generates all N^N boards first', 'Uses Dijkstra', 'Sorts rows'],
      correctIndex: 0,
      explanation: 'Backtracking prunes any branch violating non-attacking constraints immediately.',
    },
    {
      id: 'nq-q2',
      question: 'For N = 2 and N = 3, how many N-Queens solutions exist?',
      options: ['0 solutions', '1 solution', '2 solutions', 'N solutions'],
      correctIndex: 0,
      explanation: 'N=1 has 1, N=2 and N=3 have 0, N=4 has 2 solutions.',
    },
  ],
  'sudoku-solver': [
    {
      id: 'sd-q1',
      question: 'When does the Sudoku backtracking solver backtrack?',
      options: ['When no digit 1..N is valid in the current empty cell (or all fail downstream)', 'After filling row 0', 'Randomly', 'Never'],
      correctIndex: 0,
      explanation: 'Failure to complete downstream resets the cell and tries the next candidate digit.',
    },
    {
      id: 'sd-q2',
      question: 'What three constraints must each placed Sudoku digit satisfy?',
      options: ['Unique in its row, column, and sub-box', 'Ascending order', 'Even sum', 'Prime only'],
      correctIndex: 0,
      explanation: 'Standard Sudoku enforces uniqueness across row, column, and block.',
    },
  ],
  'graph-coloring': [
    {
      id: 'gc-q1',
      question: 'What is the Graph M-Coloring decision problem?',
      options: ['Can vertices be colored with ≤ m colors so no edge connects same-colored vertices?', 'Coloring edges only', 'Finding MST', 'Sorting vertices'],
      correctIndex: 0,
      explanation: 'Adjacent vertices must always receive distinct colors.',
    },
    {
      id: 'gc-q2',
      question: 'What is the complexity class of general Graph K-Coloring (for k ≥ 3)?',
      options: ['NP-Complete', 'O(V + E)', 'O(log V)', 'Constant time'],
      correctIndex: 0,
      explanation: '2-coloring (bipartite check) is O(V+E), while k ≥ 3 coloring is NP-Complete.',
    },
  ],
  'subset-sum': [
    {
      id: 'sub-q1',
      question: 'What is the base case dp[i][0] in Subset Sum?',
      options: ['True (empty subset sums to 0)', 'False', '∞', '-1'],
      correctIndex: 0,
      explanation: 'Sum 0 is always achievable by selecting zero elements.',
    },
    {
      id: 'sub-q2',
      question: 'Subset Sum is a classic example of which complexity class?',
      options: ['NP-Complete (solvable in pseudo-polynomial O(n·T) DP)', 'O(n log n)', 'Undecidable', 'Constant'],
      correctIndex: 0,
      explanation: 'It is NP-Complete in the bit-length of target T.',
    },
  ],
  'tsp-bnb': [
    {
      id: 'tsp-q1',
      question: 'When does Branch and Bound prune a partial TSP tour?',
      options: ['When its lower bound ≥ best complete tour cost found so far', 'When lower bound == 0', 'At depth 1 always', 'Never'],
      correctIndex: 0,
      explanation: 'Since cost can only meet or exceed the lower bound, that branch cannot beat bestCost.',
    },
    {
      id: 'tsp-q2',
      question: 'Unlike heuristic approximations, Branch & Bound TSP guarantees:',
      options: ['The exact global optimal tour', 'O(V²) worst-case time', 'Only local optimum', 'No backtracking'],
      correctIndex: 0,
      explanation: 'Pruned subtrees are mathematically proven suboptimal, preserving exactness.',
    },
  ],
  'knapsack-bnb': [
    {
      id: 'kb-q1',
      question: 'How does 0/1 Knapsack Branch & Bound compute a node’s upper bound?',
      options: ['Greedily adds remaining items fractionally by V/W ratio', 'Takes all items ignoring weight', 'Sets bound to 0', 'Runs Floyd-Warshall'],
      correctIndex: 0,
      explanation: 'The fractional relaxation is fast O(n) and never underestimates the best 0/1 completion.',
    },
    {
      id: 'kb-q2',
      question: 'If a node’s weight exceeds capacity W, what happens?',
      options: ['It is infeasible and pruned immediately', 'It adds a penalty', 'It continues branching', 'It resets W'],
      correctIndex: 0,
      explanation: 'Infeasible subtrees cannot yield valid solutions.',
    },
  ],
  'complexity-reference': [
    {
      id: 'ref-1',
      question: 'For T(n) = 2T(n/2) + n, which Master Theorem case applies?',
      options: ['Case 2: f(n) = Θ(n^(log_b a)) → Θ(n log n)', 'Case 1: Θ(n²)', 'Case 3: Θ(n)', 'Does not apply'],
      correctIndex: 0,
      explanation: 'a=2, b=2 → n^(log₂2) = n, matching f(n)=n → Case 2 gives Θ(n log n).',
    },
    {
      id: 'ref-2',
      question: 'What does it mean if a problem is NP-Complete?',
      options: ['It is in NP and every problem in NP reduces to it in polynomial time', 'It cannot be solved at all', 'It runs in O(n)', 'It is not in NP'],
      correctIndex: 0,
      explanation: 'NP-Complete = NP ∩ NP-Hard.',
    },
  ],
};

export function getQuizForAlgo(algoId: string): QuizQuestion[] {
  return QUIZ_BANK[algoId] ?? EXTRA_QUIZZES[algoId] ?? PARADIGM_QUIZZES[algoId] ?? QUIZ_BANK['bubble-sort'];
}
