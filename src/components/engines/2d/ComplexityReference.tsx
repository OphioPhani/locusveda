import { useMemo } from 'react';
import { useLocusStore } from '../../../store/useLocusStore';

export function ComplexityReference() {
  const a = useLocusStore((s) => s.masterA);
  const b = useLocusStore((s) => s.masterB);
  const k = useLocusStore((s) => s.masterK);
  const setMasterParams = useLocusStore((s) => s.setMasterParams);

  const masterResult = useMemo(() => {
    const crit = Math.log(a) / Math.log(b);
    const critRounded = +crit.toFixed(2);
    let caseName = '';
    let theta = '';
    if (k < crit - 0.01) {
      caseName = 'Case 1 (Leaf-heavy)';
      theta = `Θ(n^${critRounded})`;
    } else if (Math.abs(k - crit) <= 0.01) {
      caseName = 'Case 2 (Balanced)';
      theta = k === 0 ? 'Θ(log n)' : k === 1 ? 'Θ(n log n)' : `Θ(n^${k} log n)`;
    } else {
      caseName = 'Case 3 (Root-heavy)';
      theta = k === 0 ? 'Θ(1)' : k === 1 ? 'Θ(n)' : `Θ(n^${k})`;
    }
    return { critRounded, caseName, theta };
  }, [a, b, k]);

  const notations = [
    { sym: 'O(g(n))', name: 'Big-O (Upper Bound)', desc: 'Asymptotic worst/upper bound: f(n) ≤ c·g(n) for n ≥ n₀.' },
    { sym: 'Ω(g(n))', name: 'Big-Omega (Lower Bound)', desc: 'Asymptotic best/lower bound: f(n) ≥ c·g(n) for n ≥ n₀.' },
    { sym: 'Θ(g(n))', name: 'Big-Theta (Tight Bound)', desc: 'Both O(g(n)) and Ω(g(n)): exact asymptotic growth rate.' },
  ];

  const curves = [
    { label: 'O(1)', ex: 'Hash Lookup, Array Access', tone: 'text-codec-green', w: '12%' },
    { label: 'O(log n)', ex: 'Binary Search, BST Lookup', tone: 'text-codec-green', w: '24%' },
    { label: 'O(n)', ex: 'Linear Search, Counting Sort, KMP', tone: 'text-codec-blue', w: '42%' },
    { label: 'O(n log n)', ex: 'Merge Sort, Heap Sort, Timsort', tone: 'text-codec-blue', w: '58%' },
    { label: 'O(n²)', ex: 'Bubble / Insertion / Selection Sort', tone: 'text-codec-amber', w: '78%' },
    { label: 'O(2ⁿ) / O(n!)', ex: 'TSP, N-Queens, Subset Backtracking', tone: 'text-codec-red', w: '98%' },
  ];

  return (
    <div className="flex h-full w-full flex-col gap-4 overflow-y-auto p-4 text-xs">
      {/* 1. Asymptotic Notation */}
      <div className="grid gap-2 md:grid-cols-3">
        {notations.map((n) => (
          <div key={n.sym} className="border border-codec-line bg-codec-panel2 p-3">
            <div className="text-base font-bold text-codec-bright">{n.sym}</div>
            <div className="codec-label mt-0.5 !text-codec-amber">{n.name}</div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-codec-green/80">{n.desc}</p>
          </div>
        ))}
      </div>

      {/* 2. Interactive Master Theorem Solver */}
      <div className="border border-codec-line bg-codec-panel p-3">
        <div className="codec-label mb-2 !text-codec-amber">
          ◈ INTERACTIVE MASTER THEOREM: T(n) = a·T(n/b) + Θ(n^k)
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="flex flex-col gap-1">
            <span className="text-[11px] text-codec-green/75">Subproblems (a = {a})</span>
            <input
              type="range"
              min={1}
              max={8}
              value={a}
              onChange={(e) => setMasterParams({ masterA: Number(e.target.value) })}
              className="accent-codec-green"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[11px] text-codec-green/75">Factor (b = {b})</span>
            <input
              type="range"
              min={2}
              max={4}
              value={b}
              onChange={(e) => setMasterParams({ masterB: Number(e.target.value) })}
              className="accent-codec-green"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[11px] text-codec-green/75">Work exponent (k = {k})</span>
            <input
              type="range"
              min={0}
              max={3}
              step={0.5}
              value={k}
              onChange={(e) => setMasterParams({ masterK: Number(e.target.value) })}
              className="accent-codec-green"
            />
          </label>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border border-codec-dimline bg-codec-void/70 px-3 py-2">
          <span>
            T(n) = {a}·T(n/{b}) + Θ(n^{k}) · log_b(a) = <b>{masterResult.critRounded}</b>
          </span>
          <span className="text-codec-amber">{masterResult.caseName}</span>
          <span className="border border-codec-green bg-codec-green/15 px-2 py-0.5 font-bold text-codec-bright">
            {masterResult.theta}
          </span>
        </div>
      </div>

      {/* 3. Growth Hierarchy */}
      <div className="border border-codec-line bg-codec-panel p-3">
        <div className="codec-label mb-2">◈ ASYMPTOTIC GROWTH HIERARCHY</div>
        <div className="flex flex-col gap-2">
          {curves.map((c) => (
            <div key={c.label} className="flex items-center gap-3">
              <span className={`w-24 shrink-0 font-bold ${c.tone}`}>{c.label}</span>
              <div className="h-2.5 flex-1 border border-codec-dimline bg-codec-void">
                <div className="h-full bg-codec-green/50" style={{ width: c.w }} />
              </div>
              <span className="hidden w-56 truncate text-[11px] text-codec-green/70 sm:inline">{c.ex}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Amortized & P / NP */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="border border-codec-line bg-codec-panel p-3">
          <div className="codec-label mb-1.5 !text-codec-blue">◈ AMORTIZED ANALYSIS</div>
          <ul className="space-y-1 text-[11px] text-codec-green/80">
            <li>• <b>Aggregate:</b> Total cost of n ops / n (e.g., Dynamic Array push → O(1)).</li>
            <li>• <b>Accounting:</b> Prepay credits on cheap ops to cover rare expensive resizes.</li>
            <li>• <b>Potential:</b> Φ(Dᵢ) tracks stored energy across Union-Find & Splay Trees.</li>
          </ul>
        </div>
        <div className="border border-codec-line bg-codec-panel p-3">
          <div className="codec-label mb-1.5 !text-codec-red">◈ P · NP · NP-COMPLETE · NP-HARD</div>
          <ul className="space-y-1 text-[11px] text-codec-green/80">
            <li>• <b>P:</b> Solvable in deterministic polynomial time (BFS, Dijkstra, Sorting).</li>
            <li>• <b>NP:</b> Solutions verifiable in polynomial time (SAT, Subset Sum, Clique).</li>
            <li>• <b>NP-Complete:</b> Hardest problems in NP (SAT ≤ₚ 3-SAT ≤ₚ Graph Coloring / TSP-Dec).</li>
            <li>• <b>NP-Hard:</b> At least as hard as NP-Complete (TSP Optimization, Halting Problem).</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
