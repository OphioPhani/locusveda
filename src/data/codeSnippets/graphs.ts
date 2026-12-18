import { AlgorithmCodeMap } from '../../types/algorithm';
import { buildCodeMap } from './builder';

export const GRAPH_CODES: Record<string, AlgorithmCodeMap> = {
  'bst-ops': buildCodeMap({
    pseudocode: `procedure bstInsert(node, val):
  if node == null then return Node(val)
  if val < node.val then node.left ← bstInsert(node.left, val)
  else if val > node.val then node.right ← bstInsert(node.right, val)
  return node`,
    c: `Node* insert(Node* root, int val) {
  if (!root) return newNode(val);
  if (val < root->val) root->left = insert(root->left, val);
  else if (val > root->val) root->right = insert(root->right, val);
  return root;
}`,
    cpp: `Node* insert(Node* root, int val) {
  if (!root) return new Node(val);
  if (val < root->val) root->left = insert(root->left, val);
  else if (val > root->val) root->right = insert(root->right, val);
  return root;
}`,
    java: `Node insert(Node root, int val) {
  if (root == null) return new Node(val);
  if (val < root.val) root.left = insert(root.left, val);
  else if (val > root.val) root.right = insert(root.right, val);
  return root;
}`,
    python: `def bst_insert(root, val: int):
  if root is None: return Node(val)
  if val < root.val: root.left = bst_insert(root.left, val)
  elif val > root.val: root.right = bst_insert(root.right, val)
  return root`,
    rust: `fn insert(root: Option<Box<Node>>, val: i32) -> Option<Box<Node>> {
  match root {
    None => Some(Box::new(Node::new(val))),
    Some(mut n) => {
      if val < n.val { n.left = insert(n.left, val); }
      else if val > n.val { n.right = insert(n.right, val); }
      Some(n)
    }
  }
}`,
    ts: `function insert(root: TreeNode | null, val: number): TreeNode {
  if (!root) return { val, left: null, right: null };
  if (val < root.val) root.left = insert(root.left, val);
  else if (val > root.val) root.right = insert(root.right, val);
  return root;
}`,
    go: `func insert(root *Node, val int) *Node {
  if root == nil { return &Node{Val: val} }
  if val < root.Val { root.Left = insert(root.Left, val) } else if val > root.Val { root.Right = insert(root.Right, val) }
  return root
}`,
    tags: { init: [1], insert: [2], compare: [3, 4], search: [3, 4], found: [2], 'not-found': [2] },
  }),

  'tree-traversals': buildCodeMap({
    pseudocode: `inorder(n):   inorder(n.left); visit(n); inorder(n.right)
preorder(n):  visit(n); preorder(n.left); preorder(n.right)
postorder(n): postorder(n.left); postorder(n.right); visit(n)`,
    c: `void inorder(Node* n) { if(!n) return; inorder(n->left); visit(n); inorder(n->right); }
void preorder(Node* n) { if(!n) return; visit(n); preorder(n->left); preorder(n->right); }
void postorder(Node* n) { if(!n) return; postorder(n->left); postorder(n->right); visit(n); }`,
    cpp: `void inorder(Node* n) { if(!n) return; inorder(n->left); visit(n); inorder(n->right); }
void preorder(Node* n) { if(!n) return; visit(n); preorder(n->left); preorder(n->right); }
void postorder(Node* n) { if(!n) return; postorder(n->left); postorder(n->right); visit(n); }`,
    java: `void inorder(Node n) { if(n==null) return; inorder(n.left); visit(n); inorder(n.right); }
void preorder(Node n) { if(n==null) return; visit(n); preorder(n.left); preorder(n.right); }
void postorder(Node n) { if(n==null) return; postorder(n.left); postorder(n.right); visit(n); }`,
    python: `def inorder(n):
  if n: inorder(n.left); visit(n); inorder(n.right)
def preorder(n):
  if n: visit(n); preorder(n.left); preorder(n.right)
def postorder(n):
  if n: postorder(n.left); postorder(n.right); visit(n)`,
    rust: `fn inorder(n: &Option<Box<Node>>) { if let Some(x) = n { inorder(&x.left); visit(x); inorder(&x.right); } }
fn preorder(n: &Option<Box<Node>>) { if let Some(x) = n { visit(x); preorder(&x.left); preorder(&x.right); } }
fn postorder(n: &Option<Box<Node>>) { if let Some(x) = n { postorder(&x.left); postorder(&x.right); visit(x); } }`,
    ts: `const inorder = (n: Node | null) => { if(!n) return; inorder(n.left); visit(n); inorder(n.right); };
const preorder = (n: Node | null) => { if(!n) return; visit(n); preorder(n.left); preorder(n.right); };
const postorder = (n: Node | null) => { if(!n) return; postorder(n.left); postorder(n.right); visit(n); };`,
    go: `func inorder(n *Node) { if n != nil { inorder(n.Left); visit(n); inorder(n.Right) } }
func preorder(n *Node) { if n != nil { visit(n); preorder(n.Left); preorder(n.Right) } }
func postorder(n *Node) { if n != nil { postorder(n.Left); postorder(n.Right); visit(n) } }`,
    tags: { init: [1], inorder: [1], preorder: [2], postorder: [3] },
  }),

  'bfs': buildCodeMap({
    pseudocode: `procedure BFS(G, start):
  visited ← {start}; queue ← [start]
  while queue is not empty do
    u ← queue.dequeue()
    for each v in adj[u] do
      if v not in visited then
        visited.add(v); queue.enqueue(v)`,
    c: `void bfs(int start) {
  enqueue(start); visited[start] = 1;
  while (!empty()) {
    int u = dequeue();
    for (int v : adj[u])
      if (!visited[v]) { visited[v] = 1; enqueue(v); }
  }
}`,
    cpp: `void bfs(int start, vector<vector<int>>& adj) {
  queue<int> q; vector<bool> vis(adj.size());
  q.push(start); vis[start] = true;
  while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : adj[u])
      if (!vis[v]) { vis[v] = true; q.push(v); }
  }
}`,
    java: `void bfs(int start, List<List<Integer>> adj) {
  Queue<Integer> q = new ArrayDeque<>(); boolean[] vis = new boolean[adj.size()];
  q.add(start); vis[start] = true;
  while (!q.isEmpty()) {
    int u = q.poll();
    for (int v : adj.get(u))
      if (!vis[v]) { vis[v] = true; q.add(v); }
  }
}`,
    python: `from collections import deque
def bfs(adj: dict, start):
  vis, q = {start}, deque([start])
  while q:
    u = q.popleft()
    for v in adj[u]:
      if v not in vis:
        vis.add(v); q.append(v)`,
    rust: `fn bfs(adj: &[Vec<usize>], start: usize) {
  let mut vis = vec![false; adj.len()];
  let mut q = std::collections::VecDeque::from([start]);
  vis[start] = true;
  while let Some(u) = q.pop_front() {
    for &v in &adj[u] { if !vis[v] { vis[v] = true; q.push_back(v); } }
  }
}`,
    ts: `function bfs(adj: Record<string, string[]>, start: string): string[] {
  const vis = new Set([start]), q = [start], order: string[] = [];
  while (q.length) {
    const u = q.shift()!; order.push(u);
    for (const v of adj[u] ?? [])
      if (!vis.has(v)) { vis.add(v); q.push(v); }
  }
  return order;
}`,
    go: `func bfs(adj [][]int, start int) {
  vis := make([]bool, len(adj)); vis[start] = true
  q := []int{start}
  for len(q) > 0 {
    u := q[0]; q = q[1:]
    for _, v := range adj[u] { if !vis[v] { vis[v] = true; q = append(q, v) } }
  }
}`,
    tags: { init: [1, 2], dequeue: [4], enqueue: [6, 7], done: [3] },
  }),

  'dfs': buildCodeMap({
    pseudocode: `procedure DFS(u, visited):
  visited.add(u)
  for each v in adj[u] do
    if v not in visited then
      DFS(v, visited)`,
    c: `void dfs(int u) {
  visited[u] = 1;
  for (int v : adj[u])
    if (!visited[v]) dfs(v);
}`,
    cpp: `void dfs(int u, vector<vector<int>>& adj, vector<bool>& vis) {
  vis[u] = true;
  for (int v : adj[u])
    if (!vis[v]) dfs(v, adj, vis);
}`,
    java: `void dfs(int u, List<List<Integer>> adj, boolean[] vis) {
  vis[u] = true;
  for (int v : adj.get(u))
    if (!vis[v]) dfs(v, adj, vis);
}`,
    python: `def dfs(u, adj: dict, vis: set):
  vis.add(u)
  for v in adj[u]:
    if v not in vis:
      dfs(v, adj, vis)`,
    rust: `fn dfs(u: usize, adj: &[Vec<usize>], vis: &mut [bool]) {
  vis[u] = true;
  for &v in &adj[u] { if !vis[v] { dfs(v, adj, vis); } }
}`,
    ts: `function dfs(u: string, adj: Record<string, string[]>, vis = new Set<string>()) {
  vis.add(u);
  for (const v of adj[u] ?? [])
    if (!vis.has(v)) dfs(v, adj, vis);
}`,
    go: `func dfs(u int, adj [][]int, vis []bool) {
  vis[u] = true
  for _, v := range adj[u] { if !vis[v] { dfs(v, adj, vis) } }
}`,
    tags: { init: [1], visit: [2], recurse: [4, 5], done: [5] },
  }),

  'iddfs': buildCodeMap({
    pseudocode: `procedure IDDFS(start, goal):
  for limit ← 0 to maxDepth do
    if DLS(start, goal, limit) then return FOUND
procedure DLS(u, goal, limit):
  if u == goal then return true
  if limit <= 0 then return false
  for v in adj[u] do if DLS(v, goal, limit - 1) then return true`,
    c: `bool dls(int u, int goal, int limit) {
  if (u == goal) return true;
  if (limit <= 0) return false;
  for (int v : adj[u]) if (dls(v, goal, limit - 1)) return true;
  return false;
}`,
    cpp: `bool iddfs(int start, int goal, int maxD) {
  for (int limit = 0; limit <= maxD; ++limit)
    if (dls(start, goal, limit)) return true;
  return false;
}`,
    java: `boolean iddfs(int start, int goal, int maxD) {
  for (int limit = 0; limit <= maxD; limit++)
    if (dls(start, goal, limit)) return true;
  return false;
}`,
    python: `def iddfs(start, goal, max_depth):
  for limit in range(max_depth + 1):
    if dls(start, goal, limit): return True
  return False`,
    rust: `fn iddfs(start: usize, goal: usize, max_d: usize, adj: &[Vec<usize>]) -> bool {
  (0..=max_d).any(|limit| dls(start, goal, limit, adj))
}`,
    ts: `function iddfs(start: string, goal: string, maxD: number): boolean {
  for (let limit = 0; limit <= maxD; limit++)
    if (dls(start, goal, limit)) return true;
  return false;
}`,
    go: `func iddfs(start, goal, maxD int) bool {
  for limit := 0; limit <= maxD; limit++ {
    if dls(start, goal, limit) { return true }
  }
  return false
}`,
    tags: { init: [1, 2], dls: [4, 6, 7], found: [5] },
  }),

  'best-first': buildCodeMap({
    pseudocode: `procedure bestFirst(start, goal, h):
  pq ← MinHeap([(h(start), start)])
  while pq not empty do
    u ← pq.popMin()
    if u == goal then return path
    for v in adj[u] do pq.push((h(v), v))`,
    c: `int bestFirst(int start, int goal, int V, int adj[V][V], int h[]) {
  int vis[V]; memset(vis, 0, sizeof(vis));
  vis[start] = 1;
  while (1) {
    int u = -1;
    for (int i = 0; i < V; i++) if (vis[i] == 1 && (u == -1 || h[i] < h[u])) u = i;
    if (u == -1 || u == goal) return u == goal;
    vis[u] = 2;
    for (int v = 0; v < V; v++) if (adj[u][v] && !vis[v]) vis[v] = 1;
  }
}`,
    cpp: `bool bestFirst(int start, int goal, vector<vector<int>>& adj, vector<int>& h) {
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  vector<bool> vis(adj.size());
  pq.push({h[start], start}); vis[start] = true;
  while (!pq.empty()) {
    auto [_, u] = pq.top(); pq.pop();
    if (u == goal) return true;
    for (int v : adj[u]) if (!vis[v]) { vis[v] = true; pq.push({h[v], v}); }
  }
  return false;
}`,
    java: `boolean bestFirst(int start, int goal, List<List<Integer>> adj, int[] h) {
  PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
  boolean[] vis = new boolean[adj.size()];
  pq.add(new int[]{h[start], start}); vis[start] = true;
  while (!pq.isEmpty()) {
    int u = pq.poll()[1]; if (u == goal) return true;
    for (int v : adj.get(u)) if (!vis[v]) { vis[v] = true; pq.add(new int[]{h[v], v}); }
  }
  return false;
}`,
    python: `import heapq
def best_first(start, goal, adj, h):
  pq, vis = [(h(start), start)], {start}
  while pq:
    _, u = heapq.heappop(pq)
    if u == goal: return True
    for v in adj[u]:
      if v not in vis: vis.add(v); heapq.heappush(pq, (h(v), v))
  return False`,
    rust: `use std::collections::{BinaryHeap, HashSet};
use std::cmp::Reverse;
fn best_first(start: usize, goal: usize, adj: &[Vec<usize>], h: &[i32]) -> bool {
  let mut pq = BinaryHeap::from([Reverse((h[start], start))]);
  let mut vis = HashSet::from([start]);
  while let Some(Reverse((_, u))) = pq.pop() {
    if u == goal { return true; }
    for &v in &adj[u] { if vis.insert(v) { pq.push(Reverse((h[v], v))); } }
  }
  false
}`,
    ts: `function bestFirst(start: string, goal: string, adj: Record<string, string[]>, h: (id: string) => number): boolean {
  const open = [start], vis = new Set([start]);
  while (open.length) {
    open.sort((a, b) => h(a) - h(b));
    const u = open.shift()!; if (u === goal) return true;
    for (const v of adj[u] ?? []) if (!vis.has(v)) { vis.add(v); open.push(v); }
  }
  return false;
}`,
    go: `func bestFirst(start, goal int, adj [][]int, h []int) bool {
  open := []int{start}
  vis := make([]bool, len(adj)); vis[start] = true
  for len(open) > 0 {
    sort.Slice(open, func(i, j int) bool { return h[open[i]] < h[open[j]] })
    u := open[0]; open = open[1:]
    if u == goal { return true }
    for _, v := range adj[u] { if !vis[v] { vis[v] = true; open = append(open, v) } }
  }
  return false
}`,
    tags: { init: [1, 2], pop: [4], done: [5] },
  }),

  'a-star': buildCodeMap({
    pseudocode: `procedure aStar(start, goal, h):
  g[start] ← 0; open ← PQ([(h(start), start)])
  while open not empty do
    u ← open.popMinBy(g[u] + h(u))
    if u == goal then return reconstructPath(u)
    for (v, w) in adj[u] do
      if g[u] + w < g[v] then g[v] ← g[u] + w; open.push(v)`,
    c: `int aStar(int start, int goal, int V, int w[V][V], int h[]) {
  int g[V], closed[V];
  for (int i = 0; i < V; i++) { g[i] = 1e9; closed[i] = 0; }
  g[start] = 0;
  while (1) {
    int u = -1;
    for (int i = 0; i < V; i++) if (!closed[i] && (u == -1 || g[i] + h[i] < g[u] + h[u])) u = i;
    if (u == -1 || g[u] >= 1e9) return -1;
    if (u == goal) return g[goal];
    closed[u] = 1;
    for (int v = 0; v < V; v++) if (w[u][v] > 0 && g[u] + w[u][v] < g[v]) g[v] = g[u] + w[u][v];
  }
}`,
    cpp: `int aStar(int start, int goal, vector<vector<pair<int,int>>>& adj, vector<int>& h) {
  vector<int> g(adj.size(), 1e9); g[start] = 0;
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  pq.push({h[start], start});
  while (!pq.empty()) {
    int u = pq.top().second; pq.pop();
    if (u == goal) return g[goal];
    for (auto [v, w] : adj[u])
      if (g[u] + w < g[v]) { g[v] = g[u] + w; pq.push({g[v] + h[v], v}); }
  }
  return -1;
}`,
    java: `int aStar(int start, int goal, List<List<int[]>> adj, int[] h) {
  int[] g = new int[adj.size()]; Arrays.fill(g, Integer.MAX_VALUE / 2); g[start] = 0;
  PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
  pq.add(new int[]{h[start], start});
  while (!pq.isEmpty()) {
    int u = pq.poll()[1]; if (u == goal) return g[goal];
    for (int[] e : adj.get(u))
      if (g[u] + e[1] < g[e[0]]) { g[e[0]] = g[u] + e[1]; pq.add(new int[]{g[e[0]] + h[e[0]], e[0]}); }
  }
  return -1;
}`,
    python: `import heapq
def a_star(start, goal, adj, h):
  g = {start: 0}; pq = [(h(start), start)]
  while pq:
    _, u = heapq.heappop(pq)
    if u == goal: return g[u]
    for v, w in adj[u]:
      if g[u] + w < g.get(v, float('inf')):
        g[v] = g[u] + w; heapq.heappush(pq, (g[v] + h(v), v))
  return -1`,
    rust: `use std::collections::BinaryHeap;
use std::cmp::Reverse;
fn a_star(start: usize, goal: usize, adj: &[Vec<(usize, i32)>], h: &[i32]) -> Option<i32> {
  let mut g = vec![i32::MAX / 2; adj.len()]; g[start] = 0;
  let mut pq = BinaryHeap::from([Reverse((h[start], start))]);
  while let Some(Reverse((_, u))) = pq.pop() {
    if u == goal { return Some(g[goal]); }
    for &(v, w) in &adj[u] {
      if g[u] + w < g[v] { g[v] = g[u] + w; pq.push(Reverse((g[v] + h[v], v))); }
    }
  }
  None
}`,
    ts: `function aStar(start: string, goal: string, adj: Record<string, [string, number][]>, h: (id: string) => number): number {
  const g: Record<string, number> = { [start]: 0 }, open = [start];
  while (open.length) {
    open.sort((a, b) => (g[a] + h(a)) - (g[b] + h(b)));
    const u = open.shift()!; if (u === goal) return g[goal];
    for (const [v, w] of adj[u] ?? [])
      if (g[u] + w < (g[v] ?? Infinity)) { g[v] = g[u] + w; if (!open.includes(v)) open.push(v); }
  }
  return Infinity;
}`,
    go: `func aStar(start, goal int, adj [][]Edge, h []int) int {
  g := make([]int, len(adj)); for i := range g { g[i] = 1e9 }; g[start] = 0
  open := []int{start}
  for len(open) > 0 {
    sort.Slice(open, func(i, j int) bool { return g[open[i]]+h[open[i]] < g[open[j]]+h[open[j]] })
    u := open[0]; open = open[1:]
    if u == goal { return g[goal] }
    for _, e := range adj[u] {
      if g[u]+e.W < g[e.To] { g[e.To] = g[u] + e.W; open = append(open, e.To) }
    }
  }
  return -1
}`,
    tags: { init: [1, 2], pop: [4], done: [5] },
  }),

  'dijkstra': buildCodeMap({
    pseudocode: `procedure dijkstra(G, src):
  dist[src] ← 0; dist[others] ← ∞
  pq ← MinHeap([(0, src)])
  while pq not empty do
    (d, u) ← pq.popMin()
    for (v, w) in adj[u] do
      if dist[u] + w < dist[v] then
        dist[v] ← dist[u] + w; pq.push((dist[v], v))`,
    c: `void dijkstra(int src, int V, int w[V][V], int dist[]) {
  int vis[V];
  for (int i = 0; i < V; i++) { dist[i] = 1e9; vis[i] = 0; }
  dist[src] = 0;
  for (int c = 0; c < V; c++) {
    int u = -1;
    for (int i = 0; i < V; i++) if (!vis[i] && (u == -1 || dist[i] < dist[u])) u = i;
    if (u == -1 || dist[u] >= 1e9) break;
    vis[u] = 1;
    for (int v = 0; v < V; v++)
      if (w[u][v] > 0 && dist[u] + w[u][v] < dist[v]) dist[v] = dist[u] + w[u][v];
  }
}`,
    cpp: `vector<int> dijkstra(int src, vector<vector<pair<int,int>>>& adj) {
  vector<int> dist(adj.size(), 1e9); dist[src] = 0;
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  pq.push({0, src});
  while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue;
    for (auto [v, w] : adj[u])
      if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; pq.push({dist[v], v}); }
  }
  return dist;
}`,
    java: `int[] dijkstra(int src, List<List<int[]>> adj) {
  int[] dist = new int[adj.size()]; Arrays.fill(dist, Integer.MAX_VALUE); dist[src] = 0;
  PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
  pq.add(new int[]{0, src});
  while (!pq.isEmpty()) {
    int[] cur = pq.poll(); int d = cur[0], u = cur[1];
    for (int[] e : adj.get(u))
      if (d + e[1] < dist[e[0]]) { dist[e[0]] = d + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }
  }
  return dist;
}`,
    python: `import heapq
def dijkstra(adj, src):
  dist = {src: 0}; pq = [(0, src)]
  while pq:
    d, u = heapq.heappop(pq)
    if d > dist[u]: continue
    for v, w in adj[u]:
      if d + w < dist.get(v, float('inf')):
        dist[v] = d + w; heapq.heappush(pq, (dist[v], v))
  return dist`,
    rust: `fn dijkstra(adj: &[Vec<(usize, i32)>], src: usize) -> Vec<i32> {
  let mut dist = vec![i32::MAX; adj.len()]; dist[src] = 0;
  let mut pq = std::collections::BinaryHeap::from([std::cmp::Reverse((0, src))]);
  while let Some(std::cmp::Reverse((d, u))) = pq.pop() {
    if d > dist[u] { continue; }
    for &(v, w) in &adj[u] { if d + w < dist[v] { dist[v] = d + w; pq.push(std::cmp::Reverse((dist[v], v))); } }
  }
  dist
}`,
    ts: `function dijkstra(adj: Record<string, [string, number][]>, src: string) {
  const dist: Record<string, number> = { [src]: 0 };
  const pq: [number, string][] = [[0, src]];
  while (pq.length) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, u] = pq.shift()!;
    for (const [v, w] of adj[u] ?? [])
      if (d + w < (dist[v] ?? Infinity)) { dist[v] = d + w; pq.push([dist[v], v]); }
  }
  return dist;
}`,
    go: `func dijkstra(adj [][]Edge, src int) []int {
  dist := make([]int, len(adj)); vis := make([]bool, len(adj))
  for i := range dist { dist[i] = math.MaxInt / 2 }
  dist[src] = 0
  for i := 0; i < len(adj); i++ {
    u := -1
    for v := range adj { if !vis[v] && (u == -1 || dist[v] < dist[u]) { u = v } }
    if u == -1 || dist[u] >= math.MaxInt/2 { break }
    vis[u] = true
    for _, e := range adj[u] { if dist[u]+e.W < dist[e.To] { dist[e.To] = dist[u] + e.W } }
  }
  return dist
}`,
    tags: { init: [1, 2], 'extract-min': [5], relax: [7, 8], done: [8] },
  }),

  'bellman-ford': buildCodeMap({
    pseudocode: `procedure bellmanFord(V, edges, src):
  dist[src] ← 0; dist[others] ← ∞
  for i ← 1 to V - 1 do
    for (u, v, w) in edges do
      if dist[u] + w < dist[v] then dist[v] ← dist[u] + w`,
    c: `void bellmanFord(int V, Edge edges[], int E, int src) {
  dist[src] = 0;
  for (int i = 1; i < V; i++)
    for (int j = 0; j < E; j++)
      if (dist[edges[j].u] + edges[j].w < dist[edges[j].v])
        dist[edges[j].v] = dist[edges[j].u] + edges[j].w;
}`,
    cpp: `vector<int> bellmanFord(int V, vector<tuple<int,int,int>>& edges, int src) {
  vector<int> dist(V, 1e9); dist[src] = 0;
  for (int i = 1; i < V; ++i)
    for (auto [u, v, w] : edges)
      if (dist[u] < 1e9 && dist[u] + w < dist[v]) dist[v] = dist[u] + w;
  return dist;
}`,
    java: `int[] bellmanFord(int V, int[][] edges, int src) {
  int[] dist = new int[V]; Arrays.fill(dist, 1_000_000_000); dist[src] = 0;
  for (int i = 1; i < V; i++)
    for (int[] e : edges)
      if (dist[e[0]] + e[2] < dist[e[1]]) dist[e[1]] = dist[e[0]] + e[2];
  return dist;
}`,
    python: `def bellman_ford(V: int, edges: list, src: int):
  dist = [float('inf')] * V; dist[src] = 0
  for _ in range(V - 1):
    for u, v, w in edges:
      if dist[u] + w < dist[v]: dist[v] = dist[u] + w
  return dist`,
    rust: `fn bellman_ford(v: usize, edges: &[(usize, usize, i32)], src: usize) -> Vec<i32> {
  let mut dist = vec![i32::MAX / 2; v]; dist[src] = 0;
  for _ in 1..v {
    for &(u, to, w) in edges { dist[to] = dist[to].min(dist[u] + w); }
  }
  dist
}`,
    ts: `function bellmanFord(V: number, edges: [number, number, number][], src: number) {
  const dist = new Array(V).fill(Infinity); dist[src] = 0;
  for (let i = 1; i < V; i++)
    for (const [u, v, w] of edges)
      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
  return dist;
}`,
    go: `func bellmanFord(V int, edges [][3]int, src int) []int {
  dist := make([]int, V); for i := range dist { dist[i] = 1e9 }; dist[src] = 0
  for i := 1; i < V; i++ {
    for _, e := range edges { if dist[e[0]]+e[2] < dist[e[1]] { dist[e[1]] = dist[e[0]] + e[2] } }
  }
  return dist
}`,
    tags: { init: [1, 2], relax: [4, 5], done: [5] },
  }),

  'floyd-warshall': buildCodeMap({
    pseudocode: `procedure floydWarshall(dist):
  for k ← 0 to V - 1 do
    for i ← 0 to V - 1 do
      for j ← 0 to V - 1 do
        dist[i][j] ← min(dist[i][j], dist[i][k] + dist[k][j])`,
    c: `for (int k = 0; k < V; k++)
  for (int i = 0; i < V; i++)
    for (int j = 0; j < V; j++)
      if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];`,
    cpp: `for (int k = 0; k < V; ++k)
  for (int i = 0; i < V; ++i)
    for (int j = 0; j < V; ++j)
      d[i][j] = min(d[i][j], d[i][k] + d[k][j]);`,
    java: `for (int k = 0; k < V; k++)
  for (int i = 0; i < V; i++)
    for (int j = 0; j < V; j++)
      d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);`,
    python: `for k in range(V):
  for i in range(V):
    for j in range(V):
      d[i][j] = min(d[i][j], d[i][k] + d[k][j])`,
    rust: `for k in 0..v {
  for i in 0..v {
    for j in 0..v { d[i][j] = d[i][j].min(d[i][k] + d[k][j]); }
  }
}`,
    ts: `for (let k = 0; k < V; k++)
  for (let i = 0; i < V; i++)
    for (let j = 0; j < V; j++)
      d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);`,
    go: `for k := 0; k < V; k++ {
  for i := 0; i < V; i++ {
    for j := 0; j < V; j++ { d[i][j] = min(d[i][j], d[i][k]+d[k][j]) }
  }
}`,
    tags: { init: [1], update: [4, 5], done: [5] },
  }),

  'prims-mst': buildCodeMap({
    pseudocode: `procedure primMST(G, start):
  inMST ← {start}
  while |inMST| < V do
    (u, v, w) ← minWeightEdgeCrossing(inMST, V - inMST)
    inMST.add(v); mstEdges.add((u, v))`,
    c: `int primMST(int V, int w[V][V]) {
  int key[V], inMST[V], total = 0;
  for (int i = 0; i < V; i++) { key[i] = 1e9; inMST[i] = 0; }
  key[0] = 0;
  for (int c = 0; c < V; c++) {
    int u = -1;
    for (int i = 0; i < V; i++) if (!inMST[i] && (u == -1 || key[i] < key[u])) u = i;
    inMST[u] = 1; total += key[u];
    for (int v = 0; v < V; v++) if (w[u][v] > 0 && !inMST[v] && w[u][v] < key[v]) key[v] = w[u][v];
  }
  return total;
}`,
    cpp: `int primMST(vector<vector<pair<int,int>>>& adj) {
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  vector<bool> inMST(adj.size()); int cost = 0;
  pq.push({0, 0});
  while (!pq.empty()) {
    auto [w, u] = pq.top(); pq.pop();
    if (inMST[u]) continue;
    inMST[u] = true; cost += w;
    for (auto [v, ew] : adj[u]) if (!inMST[v]) pq.push({ew, v});
  }
  return cost;
}`,
    java: `int primMST(List<List<int[]>> adj) {
  boolean[] inMST = new boolean[adj.size()];
  PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
  pq.add(new int[]{0, 0}); int cost = 0;
  while (!pq.isEmpty()) {
    int[] cur = pq.poll(); int w = cur[0], u = cur[1];
    if (inMST[u]) continue;
    inMST[u] = true; cost += w;
    for (int[] e : adj.get(u)) if (!inMST[e[0]]) pq.add(new int[]{e[1], e[0]});
  }
  return cost;
}`,
    python: `import heapq
def prim_mst(adj, start):
  in_mst, pq, total = set(), [(0, start)], 0
  while pq:
    w, u = heapq.heappop(pq)
    if u in in_mst: continue
    in_mst.add(u); total += w
    for v, ew in adj[u]:
      if v not in in_mst: heapq.heappush(pq, (ew, v))
  return total`,
    rust: `use std::collections::BinaryHeap;
use std::cmp::Reverse;
fn prim_mst(adj: &[Vec<(usize, i32)>]) -> i32 {
  let mut in_mst = vec![false; adj.len()];
  let mut pq = BinaryHeap::from([Reverse((0, 0usize))]);
  let mut cost = 0;
  while let Some(Reverse((w, u))) = pq.pop() {
    if in_mst[u] { continue; }
    in_mst[u] = true; cost += w;
    for &(v, ew) in &adj[u] { if !in_mst[v] { pq.push(Reverse((ew, v))); } }
  }
  cost
}`,
    ts: `function primMST(nodes: string[], edges: { from: string; to: string; weight: number }[]): number {
  const inMST = new Set([nodes[0]]); let total = 0;
  while (inMST.size < nodes.length) {
    const crossing = edges.filter((e) => inMST.has(e.from) !== inMST.has(e.to));
    if (!crossing.length) break;
    crossing.sort((a, b) => a.weight - b.weight);
    const best = crossing[0];
    total += best.weight; inMST.add(inMST.has(best.from) ? best.to : best.from);
  }
  return total;
}`,
    go: `func primMST(adj [][]Edge) int {
  inMST := make([]bool, len(adj)); key := make([]int, len(adj))
  for i := range key { key[i] = math.MaxInt }
  key[0] = 0; cost := 0
  for range adj {
    u := -1
    for i := range adj { if !inMST[i] && (u == -1 || key[i] < key[u]) { u = i } }
    inMST[u] = true; cost += key[u]
    for _, e := range adj[u] { if !inMST[e.To] && e.W < key[e.To] { key[e.To] = e.W } }
  }
  return cost
}`,
    tags: { init: [1, 2], 'pick-edge': [4, 5], done: [5] },
  }),

  'kruskals-mst': buildCodeMap({
    pseudocode: `procedure kruskalMST(V, edges):
  sort edges ascending by weight
  for (u, v, w) in edges do
    if find(u) != find(v) then
      union(u, v); mst.add((u, v))
    else rejectEdge((u, v))`,
    c: `int kruskal(Edge edges[], int E) {
  qsort(edges, E, sizeof(Edge), cmpWeight);
  for (int i = 0; i < E; i++)
    if (find(edges[i].u) != find(edges[i].v)) unite(edges[i].u, edges[i].v);
}`,
    cpp: `int kruskal(int V, vector<tuple<int,int,int>>& edges) {
  sort(edges.begin(), edges.end());
  int cost = 0;
  for (auto [w, u, v] : edges)
    if (dsu.unite(u, v)) cost += w;
  return cost;
}`,
    java: `int kruskal(int V, int[][] edges) {
  Arrays.sort(edges, Comparator.comparingInt(e -> e[2]));
  int cost = 0;
  for (int[] e : edges) if (dsu.union(e[0], e[1])) cost += e[2];
  return cost;
}`,
    python: `def kruskal(V: int, edges: list):
  edges.sort(key=lambda e: e[2])
  cost = 0
  for u, v, w in edges:
    if find(u) != find(v): union(u, v); cost += w
  return cost`,
    rust: `fn kruskal(v: usize, edges: &mut [(i32, usize, usize)]) -> i32 {
  edges.sort_by_key(|e| e.0);
  let mut dsu = DSU::new(v);
  edges.iter().filter(|&&(_, u, to)| dsu.union(u, to)).map(|e| e.0).sum()
}`,
    ts: `function kruskal(edges: [string, string, number][]) {
  edges.sort((a, b) => a[2] - b[2]);
  for (const [u, v, w] of edges)
    if (find(u) !== find(v)) { union(u, v); /* add to MST */ }
}`,
    go: `func kruskal(edges []Edge) int {
  sort.Slice(edges, func(i, j int) bool { return edges[i].W < edges[j].W })
  cost := 0
  for _, e := range edges { if dsu.Union(e.U, e.V) { cost += e.W } }
  return cost
}`,
    tags: { init: [1, 2], union: [4, 5], reject: [6], done: [5] },
  }),

  'topological-sort': buildCodeMap({
    pseudocode: `procedure kahnTopoSort(V, adj):
  compute indegree[v] for all v
  queue ← [v for v if indegree[v] == 0]
  while queue not empty do
    u ← queue.dequeue(); order.append(u)
    for v in adj[u] do
      indegree[v]--; if indegree[v] == 0 then queue.enqueue(v)`,
    c: `void topoSort(int V, int adj[V][V], int indeg[], int order[]) {
  int q[V], head = 0, tail = 0, idx = 0;
  for (int i = 0; i < V; i++) if (indeg[i] == 0) q[tail++] = i;
  while (head < tail) {
    int u = q[head++]; order[idx++] = u;
    for (int v = 0; v < V; v++) if (adj[u][v] && --indeg[v] == 0) q[tail++] = v;
  }
}`,
    cpp: `vector<int> topoSort(int V, vector<vector<int>>& adj) {
  vector<int> indeg(V), order; queue<int> q;
  for (auto& row : adj) for (int v : row) indeg[v]++;
  for (int i = 0; i < V; ++i) if (!indeg[i]) q.push(i);
  while (!q.empty()) {
    int u = q.front(); q.pop(); order.push_back(u);
    for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
  }
  return order;
}`,
    java: `List<Integer> topoSort(int V, List<List<Integer>> adj) {
  int[] indeg = new int[V];
  for (var row : adj) for (int v : row) indeg[v]++;
  Queue<Integer> q = new ArrayDeque<>();
  for (int i = 0; i < V; i++) if (indeg[i] == 0) q.add(i);
  List<Integer> order = new ArrayList<>();
  while (!q.isEmpty()) {
    int u = q.poll(); order.add(u);
    for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);
  }
  return order;
}`,
    python: `from collections import deque
def topo_sort(V, adj):
  indeg = [0]*V
  for row in adj:
    for v in row: indeg[v] += 1
  q = deque([i for i in range(V) if indeg[i] == 0])
  order = []
  while q:
    u = q.popleft(); order.append(u)
    for v in adj[u]:
      indeg[v] -= 1
      if indeg[v] == 0: q.append(v)
  return order`,
    rust: `use std::collections::VecDeque;
fn topo_sort(adj: &[Vec<usize>]) -> Vec<usize> {
  let mut indeg = vec![0usize; adj.len()];
  for row in adj { for &v in row { indeg[v] += 1; } }
  let mut q: VecDeque<usize> = (0..adj.len()).filter(|&i| indeg[i] == 0).collect();
  let mut order = Vec::new();
  while let Some(u) = q.pop_front() {
    order.push(u);
    for &v in &adj[u] { indeg[v] -= 1; if indeg[v] == 0 { q.push_back(v); } }
  }
  order
}`,
    ts: `function topoSort(nodes: string[], adj: Record<string, string[]>, indeg: Record<string, number>) {
  const q = nodes.filter((n) => indeg[n] === 0), order: string[] = [];
  while (q.length) {
    const u = q.shift()!; order.push(u);
    for (const v of adj[u] ?? []) if (--indeg[v] === 0) q.push(v);
  }
  return order;
}`,
    go: `func topoSort(adj [][]int) []int {
  indeg := make([]int, len(adj))
  for _, row := range adj { for _, v := range row { indeg[v]++ } }
  var q, order []int
  for i, d := range indeg { if d == 0 { q = append(q, i) } }
  for len(q) > 0 {
    u := q[0]; q = q[1:]; order = append(order, u)
    for _, v := range adj[u] { indeg[v]--; if indeg[v] == 0 { q = append(q, v) } }
  }
  return order
}`,
    tags: { init: [2, 3], pop: [5], done: [7] },
  }),

  'scc': buildCodeMap({
    pseudocode: `procedure kosarajuSCC(G):
  Pass 1: run DFS on G, push vertices to finishStack on exit
  Transpose G → G_rev
  Pass 2: pop vertices from finishStack, run DFS on G_rev to form SCCs`,
    c: `void dfs1(int u, int V, int adj[V][V], int vis[], int st[], int *top) {
  vis[u] = 1;
  for (int v = 0; v < V; v++) if (adj[u][v] && !vis[v]) dfs1(v, V, adj, vis, st, top);
  st[(*top)++] = u;
}
void dfs2(int u, int V, int rev[V][V], int vis[], int comp[], int *sz) {
  vis[u] = 1; comp[(*sz)++] = u;
  for (int v = 0; v < V; v++) if (rev[u][v] && !vis[v]) dfs2(v, V, rev, vis, comp, sz);
}`,
    cpp: `vector<vector<int>> kosarajuSCC(int V, vector<vector<int>>& adj, vector<vector<int>>& rev) {
  vector<bool> vis(V); vector<int> st;
  function<void(int)> dfs1 = [&](int u) {
    vis[u] = true; for (int v : adj[u]) if (!vis[v]) dfs1(v); st.push_back(u);
  };
  for (int i = 0; i < V; ++i) if (!vis[i]) dfs1(i);
  fill(vis.begin(), vis.end(), false);
  vector<vector<int>> sccs;
  function<void(int, vector<int>&)> dfs2 = [&](int u, vector<int>& c) {
    vis[u] = true; c.push_back(u); for (int v : rev[u]) if (!vis[v]) dfs2(v, c);
  };
  while (!st.empty()) {
    int u = st.back(); st.pop_back();
    if (!vis[u]) { sccs.emplace_back(); dfs2(u, sccs.back()); }
  }
  return sccs;
}`,
    java: `List<List<Integer>> kosarajuSCC(int V, List<List<Integer>> adj, List<List<Integer>> rev) {
  boolean[] vis = new boolean[V]; Deque<Integer> st = new ArrayDeque<>();
  for (int i = 0; i < V; i++) if (!vis[i]) dfs1(i, adj, vis, st);
  Arrays.fill(vis, false); List<List<Integer>> sccs = new ArrayList<>();
  while (!st.isEmpty()) {
    int u = st.pop();
    if (!vis[u]) { List<Integer> comp = new ArrayList<>(); dfs2(u, rev, vis, comp); sccs.add(comp); }
  }
  return sccs;
}`,
    python: `def kosaraju_scc(V: int, adj: list[list[int]], rev_adj: list[list[int]]) -> list[list[int]]:
  vis, stack, sccs = set(), [], []
  def dfs1(u):
    vis.add(u)
    for v in adj[u]:
      if v not in vis: dfs1(v)
    stack.append(u)
  def dfs2(u, comp):
    vis.add(u); comp.append(u)
    for v in rev_adj[u]:
      if v not in vis: dfs2(v, comp)
  for i in range(V):
    if i not in vis: dfs1(i)
  vis.clear()
  while stack:
    u = stack.pop()
    if u not in vis: comp = []; dfs2(u, comp); sccs.append(comp)
  return sccs`,
    rust: `fn kosaraju_scc(adj: &[Vec<usize>], rev: &[Vec<usize>]) -> Vec<Vec<usize>> {
  fn dfs1(u: usize, adj: &[Vec<usize>], vis: &mut [bool], st: &mut Vec<usize>) {
    vis[u] = true; for &v in &adj[u] { if !vis[v] { dfs1(v, adj, vis, st); } } st.push(u);
  }
  fn dfs2(u: usize, rev: &[Vec<usize>], vis: &mut [bool], comp: &mut Vec<usize>) {
    vis[u] = true; comp.push(u); for &v in &rev[u] { if !vis[v] { dfs2(v, rev, vis, comp); } }
  }
  let (mut vis, mut st, mut sccs) = (vec![false; adj.len()], vec![], vec![]);
  for i in 0..adj.len() { if !vis[i] { dfs1(i, adj, &mut vis, &mut st); } }
  vis.fill(false);
  while let Some(u) = st.pop() {
    if !vis[u] { let mut c = vec![]; dfs2(u, rev, &mut vis, &mut c); sccs.push(c); }
  }
  sccs
}`,
    ts: `function kosarajuSCC(nodes: string[], adj: Record<string, string[]>, revAdj: Record<string, string[]>): string[][] {
  const vis = new Set<string>(), stack: string[] = [], sccs: string[][] = [];
  const dfs1 = (u: string) => { vis.add(u); for (const v of adj[u] ?? []) if (!vis.has(v)) dfs1(v); stack.push(u); };
  const dfs2 = (u: string, c: string[]) => { vis.add(u); c.push(u); for (const v of revAdj[u] ?? []) if (!vis.has(v)) dfs2(v, c); };
  for (const n of nodes) if (!vis.has(n)) dfs1(n);
  vis.clear();
  while (stack.length) { const u = stack.pop()!; if (!vis.has(u)) { const c: string[] = []; dfs2(u, c); sccs.push(c); } }
  return sccs;
}`,
    go: `func kosarajuSCC(adj, rev [][]int) [][]int {
  vis := make([]bool, len(adj)); var st []int
  var dfs1 func(int)
  dfs1 = func(u int) { vis[u] = true; for _, v := range adj[u] { if !vis[v] { dfs1(v) } }; st = append(st, u) }
  for i := range adj { if !vis[i] { dfs1(i) } }
  clear(vis); var sccs [][]int
  var dfs2 func(int, *[]int)
  dfs2 = func(u int, c *[]int) { vis[u] = true; *c = append(*c, u); for _, v := range rev[u] { if !vis[v] { dfs2(v, c) } } }
  for i := len(st) - 1; i >= 0; i-- {
    if u := st[i]; !vis[u] { var c []int; dfs2(u, &c); sccs = append(sccs, c) }
  }
  return sccs
}`,
    tags: { pass1: [2], pass2: [4] },
  }),

  'ford-fulkerson': buildCodeMap({
    pseudocode: `procedure fordFulkerson(G, s, t):
  maxFlow ← 0
  while exists augmenting path P from s to t in residual graph do
    bottleneck ← min residual capacity along P
    augment flow along P by bottleneck
    maxFlow ← maxFlow + bottleneck
  return maxFlow`,
    c: `int fordFulkerson(int cap[V][V], int s, int t) {
  int maxFlow = 0;
  while (bfsResidual(cap, s, t, parent)) {
    int pathFlow = minResidualOnPath(parent, s, t);
    updateResidualGraph(parent, s, t, pathFlow);
    maxFlow += pathFlow;
  }
  return maxFlow;
}`,
    cpp: `int fordFulkerson(int s, int t) {
  int flow = 0;
  while (int pushed = findAugmentingPath(s, t)) flow += pushed;
  return flow;
}`,
    java: `int maxFlow(int s, int t) {
  int flow = 0;
  while (hasAugmentingPath(s, t)) flow += augment(s, t);
  return flow;
}`,
    python: `def ford_fulkerson(cap, s, t):
  max_flow = 0
  while (path := bfs_residual(cap, s, t)):
    bottleneck = min(cap[u][v] for u, v in path)
    max_flow += bottleneck
  return max_flow`,
    rust: `use std::collections::VecDeque;
fn ford_fulkerson(cap: &mut [Vec<i32>], s: usize, t: usize) -> i32 {
  let n = cap.len(); let mut flow = 0;
  loop {
    let mut parent = vec![None; n]; parent[s] = Some(s);
    let mut q = VecDeque::from([s]);
    while let Some(u) = q.pop_front() {
      for v in 0..n { if parent[v].is_none() && cap[u][v] > 0 { parent[v] = Some(u); q.push_back(v); } }
    }
    if parent[t].is_none() { break; }
    let (mut push, mut v) = (i32::MAX, t);
    while v != s { let u = parent[v].unwrap(); push = push.min(cap[u][v]); v = u; }
    v = t;
    while v != s { let u = parent[v].unwrap(); cap[u][v] -= push; cap[v][u] += push; v = u; }
    flow += push;
  }
  flow
}`,
    ts: `function fordFulkerson(cap: number[][], s: number, t: number): number {
  const n = cap.length, res = cap.map((r) => [...r]); let maxFlow = 0;
  while (true) {
    const parent = new Array(n).fill(-1); parent[s] = s; const q = [s];
    while (q.length && parent[t] === -1) {
      const u = q.shift()!;
      for (let v = 0; v < n; v++) if (parent[v] === -1 && res[u][v] > 0) { parent[v] = u; q.push(v); }
    }
    if (parent[t] === -1) break;
    let push = Infinity;
    for (let v = t; v !== s; v = parent[v]) push = Math.min(push, res[parent[v]][v]);
    for (let v = t; v !== s; v = parent[v]) { res[parent[v]][v] -= push; res[v][parent[v]] += push; }
    maxFlow += push;
  }
  return maxFlow;
}`,
    go: `func fordFulkerson(cap [][]int, s, t int) int {
  n := len(cap); maxFlow := 0
  for {
    parent := make([]int, n); for i := range parent { parent[i] = -1 }; parent[s] = s
    q := []int{s}
    for len(q) > 0 && parent[t] == -1 {
      u := q[0]; q = q[1:]
      for v := 0; v < n; v++ { if parent[v] == -1 && cap[u][v] > 0 { parent[v] = u; q = append(q, v) } }
    }
    if parent[t] == -1 { break }
    push := math.MaxInt
    for v := t; v != s; v = parent[v] { push = min(push, cap[parent[v]][v]) }
    for v := t; v != s; v = parent[v] { cap[parent[v]][v] -= push; cap[v][parent[v]] += push }
    maxFlow += push
  }
  return maxFlow
}`,
    tags: { init: [1, 2], augment: [4, 5, 6], done: [7] },
  }),
};
