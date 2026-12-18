import { useEffect, useMemo, useRef, useState } from 'react';
import { Box, CheckCircle2, ChevronDown, ChevronRight, RotateCcw, Search } from 'lucide-react';
import { ALGORITHM_CATALOG } from '../../algorithms/registry';
import { useLocusStore } from '../../store/useLocusStore';
import { TacticalPanel } from '../ui/CodecPrimitives';
import { AuthorCredits } from '../ui/AuthorCredits';

export function AlgorithmCatalog() {
  const algoId = useLocusStore((s) => s.algoId);
  const masteredIds = useLocusStore((s) => s.masteredIds);
  const selectAlgo = useLocusStore((s) => s.selectAlgo);
  const resetProgress = useLocusStore((s) => s.resetProgress);
  const searchFocusTick = useLocusStore((s) => s.searchFocusTick);

  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (searchFocusTick > 0) {
      searchRef.current?.focus();
      searchRef.current?.select();
    }
  }, [searchFocusTick]);

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = ALGORITHM_CATALOG.filter(
      (a) =>
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.subCategory.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
    const map: Record<string, Record<string, typeof filtered>> = {};
    for (const item of filtered) {
      map[item.category] = map[item.category] ?? {};
      map[item.category][item.subCategory] = map[item.category][item.subCategory] ?? [];
      map[item.category][item.subCategory].push(item);
    }
    return map;
  }, [query]);

  const toggleCat = (cat: string) => setCollapsed((prev) => ({ ...prev, [cat]: !prev[cat] }));

  return (
    <TacticalPanel
      title="CATALOG"
      meta={`${masteredIds.length}/${ALGORITHM_CATALOG.length} MASTERED`}
      className="h-full"
      bodyClassName="flex flex-col gap-2 p-2.5 overflow-hidden"
    >
      {/* Search filter */}
      <div className="relative shrink-0">
        <Search size={13} className="pointer-events-none absolute left-2.5 top-2.5 text-codec-green/55" />
        <input
          ref={searchRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 57 algos (Ctrl+K)..."
          aria-label="Filter algorithms"
          className="codec-input w-full py-1.5 pl-8 pr-2 text-xs"
        />
      </div>

      {/* Mastery progress bar */}
      <div className="shrink-0">
        <div className="h-1.5 w-full border border-codec-dimline bg-codec-void">
          <div
            className="h-full bg-codec-green transition-all duration-300"
            style={{ width: `${Math.round((masteredIds.length / ALGORITHM_CATALOG.length) * 100)}%` }}
          />
        </div>
      </div>

      {/* Scrollable category tree */}
      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-1">
        {Object.entries(grouped).map(([category, subs]) => {
          const isCollapsed = collapsed[category] && !query;
          return (
            <div key={category} className="border border-codec-dimline bg-codec-void/40">
              <button
                type="button"
                onClick={() => toggleCat(category)}
                className="flex w-full items-center justify-between bg-codec-panel2/80 px-2 py-1.5 text-left text-[10px] font-bold tracking-[0.14em] text-codec-bright uppercase hover:text-codec-green"
              >
                <span className="truncate">{category}</span>
                {isCollapsed ? <ChevronRight size={13} /> : <ChevronDown size={13} />}
              </button>

              {!isCollapsed && (
                <div className="space-y-2 p-1.5">
                  {Object.entries(subs).map(([sub, items]) => (
                    <div key={sub}>
                      <div className="px-1.5 pb-0.5 text-[9px] tracking-[0.18em] text-codec-green/50 uppercase">
                        {sub}
                      </div>
                      <div className="space-y-0.5">
                        {items.map((item) => {
                          const active = item.id === algoId;
                          const mastered = masteredIds.includes(item.id);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => selectAlgo(item.id)}
                              className={`codec-channel flex w-full items-center justify-between gap-1.5 px-2 py-1 text-left text-[11px] ${
                                active ? 'active text-codec-bright font-bold' : 'text-codec-green/85'
                              }`}
                            >
                              <span className="truncate">
                                {active ? '▶ ' : ''}
                                {item.name}
                              </span>
                              <span className="flex shrink-0 items-center gap-1">
                                {item.scene3d && (
                                  <span title="Supports 3D View" className="text-codec-blue/80">
                                    <Box size={11} />
                                  </span>
                                )}
                                {mastered && (
                                  <span title="Mastered in Test Mode" className="text-codec-green">
                                    <CheckCircle2 size={12} />
                                  </span>
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {Object.keys(grouped).length === 0 && (
          <div className="py-6 text-center text-xs text-codec-green/50">No matching algorithms.</div>
        )}
      </div>

      {/* Author Credits & Reset Progress */}
      <div className="shrink-0 space-y-2 border-t border-codec-dimline pt-2">
        <AuthorCredits />
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="codec-btn flex w-full items-center justify-center gap-1.5 py-1.5 text-[10px]"
          >
            <RotateCcw size={12} />
            Reset Progress
          </button>
        ) : (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
              }}
              className="codec-btn flex-1 border-codec-red py-1 text-[10px] text-codec-red"
            >
              Confirm Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="codec-btn px-2.5 py-1 text-[10px]"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </TacticalPanel>
  );
}
