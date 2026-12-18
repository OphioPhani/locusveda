import { useEffect, useState } from 'react';
import { AlertTriangle, Box, Layers, Sparkles } from 'lucide-react';
import { getAlgoMeta } from '../../algorithms/registry';
import { useLocusStore } from '../../store/useLocusStore';

export function InputToolbar() {
  const algoId = useLocusStore((s) => s.algoId);
  const input = useLocusStore((s) => s.input);
  const viewMode = useLocusStore((s) => s.viewMode);
  const setViewMode = useLocusStore((s) => s.setViewMode);
  const setInput = useLocusStore((s) => s.setInput);
  const applyPreset = useLocusStore((s) => s.applyPreset);
  const sortCurrentInput = useLocusStore((s) => s.sortCurrentInput);

  const meta = getAlgoMeta(algoId);
  const [arrayText, setArrayText] = useState(input.array.join(', '));
  const [targetText, setTargetText] = useState(String(input.target));
  const [edgesText, setEdgesText] = useState(input.customEdges ?? '');

  useEffect(() => {
    setArrayText(input.array.join(', '));
    setTargetText(String(input.target));
    setEdgesText(input.customEdges ?? '');
  }, [algoId, input.array, input.target, input.customEdges]);

  const isSorted = input.array.every((v, i, arr) => i === 0 || arr[i - 1] <= v);
  const showUnsortedWarning = Boolean(meta.requiresSorted && !isSorted);

  const commitArray = (raw: string) => {
    const nums = raw
      .split(/[\s,]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && Number.isFinite(n))
      .slice(0, 14);
    if (nums.length >= 2) {
      setInput({ array: nums }, true);
    }
  };

  const commitTarget = (raw: string) => {
    const n = Number(raw);
    if (!Number.isNaN(n) && Number.isFinite(n)) {
      setInput({ target: n });
    }
  };

  const supports3D = meta.scene3d !== null;

  return (
    <div className="flex flex-col gap-2 border-b border-codec-dimline bg-codec-panel2/80 px-3 py-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {/* Algorithm inputs depending on inputKind */}
        <div className="flex flex-1 flex-wrap items-center gap-2">
          {(meta.inputKind === 'array' ||
            meta.inputKind === 'array-target' ||
            meta.inputKind === 'hash' ||
            meta.inputKind === 'tree' ||
            meta.inputKind === 'dp-coin' ||
            meta.inputKind === 'dp-chain') && (
            <>
              <div className="flex items-center gap-1.5">
                <span className="codec-label">DATA:</span>
                <input
                  type="text"
                  value={arrayText}
                  onChange={(e) => setArrayText(e.target.value)}
                  onBlur={() => commitArray(arrayText)}
                  onKeyDown={(e) => e.key === 'Enter' && commitArray(arrayText)}
                  placeholder="14, 3, 27, 9, 2"
                  className="codec-input w-48 sm:w-64 px-2 py-1 text-xs"
                  aria-label="Custom array values"
                />
                <button
                  type="button"
                  onClick={() => commitArray(arrayText)}
                  className="codec-btn px-2 py-1 text-[10px]"
                >
                  Apply
                </button>
              </div>

              {(meta.inputKind === 'array-target' ||
                meta.inputKind === 'tree' ||
                meta.inputKind === 'dp-coin') && (
                <div className="flex items-center gap-1.5">
                  <span className="codec-label">TARGET:</span>
                  <input
                    type="number"
                    value={targetText}
                    onChange={(e) => {
                      setTargetText(e.target.value);
                      commitTarget(e.target.value);
                    }}
                    className="codec-input w-20 px-2 py-1 text-xs"
                    aria-label="Target value"
                  />
                </div>
              )}

              {/* Presets */}
              <div className="flex flex-wrap items-center gap-1">
                {(
                  [
                    ['random', 'Random'],
                    ['nearly-sorted', 'Nearly Sorted'],
                    ['reversed', 'Reversed'],
                    ['few-unique', 'Few Unique'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => applyPreset(key)}
                    className="codec-btn px-2 py-1 text-[9px]"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </>
          )}

          {meta.inputKind === 'string-match' && (
            <div className="flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-1.5">
                <span className="codec-label">TEXT:</span>
                <input
                  type="text"
                  value={input.text}
                  onChange={(e) => setInput({ text: e.target.value.slice(0, 26) })}
                  className="codec-input w-44 px-2 py-1 text-xs uppercase"
                />
              </label>
              <label className="flex items-center gap-1.5">
                <span className="codec-label">PATTERN:</span>
                <input
                  type="text"
                  value={input.pattern}
                  onChange={(e) => setInput({ pattern: e.target.value.slice(0, 12) })}
                  className="codec-input w-28 px-2 py-1 text-xs uppercase"
                />
              </label>
            </div>
          )}

          {meta.inputKind === 'graph' && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="codec-label">EDGES (opt):</span>
              <input
                type="text"
                value={edgesText}
                onChange={(e) => setEdgesText(e.target.value)}
                onBlur={() => setInput({ customEdges: edgesText })}
                onKeyDown={(e) => e.key === 'Enter' && setInput({ customEdges: edgesText })}
                placeholder="A-B:4,A-C:2,B-C:1,C-D:5"
                className="codec-input w-56 sm:w-72 px-2 py-1 text-xs"
              />
              <button
                type="button"
                onClick={() => setInput({ customEdges: edgesText })}
                className="codec-btn px-2 py-1 text-[10px]"
              >
                Build
              </button>
              {edgesText && (
                <button
                  type="button"
                  onClick={() => {
                    setEdgesText('');
                    setInput({ customEdges: '' });
                  }}
                  className="codec-btn px-2 py-1 text-[10px]"
                >
                  Default
                </button>
              )}
            </div>
          )}

          {meta.inputKind === 'dp-knapsack' && (
            <label className="flex items-center gap-1.5">
              <span className="codec-label">CAPACITY W:</span>
              <input
                type="number"
                min={3}
                max={8}
                value={input.dpParamA ?? '7'}
                onChange={(e) => setInput({ dpParamA: e.target.value })}
                className="codec-input w-16 px-2 py-1 text-xs"
              />
            </label>
          )}

          {meta.inputKind === 'dp-strings' && (
            <div className="flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-1.5">
                <span className="codec-label">STR A:</span>
                <input
                  type="text"
                  value={input.dpParamA ?? ''}
                  onChange={(e) => setInput({ dpParamA: e.target.value.slice(0, 7) })}
                  className="codec-input w-28 px-2 py-1 text-xs uppercase"
                />
              </label>
              <label className="flex items-center gap-1.5">
                <span className="codec-label">STR B:</span>
                <input
                  type="text"
                  value={input.dpParamB ?? ''}
                  onChange={(e) => setInput({ dpParamB: e.target.value.slice(0, 7) })}
                  className="codec-input w-28 px-2 py-1 text-xs uppercase"
                />
              </label>
            </div>
          )}

          {meta.inputKind === 'board-n' && (
            <div className="flex items-center gap-2">
              <span className="codec-label">BOARD N:</span>
              {[4, 5, 6].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setInput({ boardSize: n })}
                  className={`codec-btn px-2.5 py-1 text-[10px] ${
                    (input.boardSize ?? 4) === n ? 'codec-btn-solid' : ''
                  }`}
                >
                  {n}×{n}
                </button>
              ))}
            </div>
          )}

          {(meta.inputKind === 'none' || meta.inputKind === 'sudoku') && (
            <span className="flex items-center gap-1.5 text-[11px] text-codec-green/70">
              <Sparkles size={13} className="text-codec-amber" />
              {meta.description}
            </span>
          )}
        </div>

        {/* 2D <-> 3D View Toggle (Only shown when algorithm supports 3D) */}
        {supports3D && (
          <div className="flex shrink-0 border border-codec-line bg-codec-void/80 p-0.5" role="group" aria-label="Canvas Dimension">
            <button
              type="button"
              onClick={() => setViewMode('2d')}
              className={`flex items-center gap-1 px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase transition-colors ${
                viewMode === '2d' ? 'bg-codec-green text-codec-black font-bold' : 'text-codec-green/80 hover:text-codec-bright'
              }`}
            >
              <Layers size={12} />
              2D
            </button>
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`flex items-center gap-1 px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase transition-colors ${
                viewMode === '3d' ? 'bg-codec-blue text-black font-bold' : 'text-codec-green/80 hover:text-codec-bright'
              }`}
            >
              <Box size={12} />
              3D
            </button>
          </div>
        )}
      </div>

      {/* Auto-validation warning with one-click fix */}
      {showUnsortedWarning && (
        <div className="flex flex-wrap items-center justify-between gap-2 border border-codec-amber/60 bg-codec-amber/10 px-2.5 py-1 text-[11px] text-codec-amber">
          <span className="flex items-center gap-1.5">
            <AlertTriangle size={13} />
            {meta.name} requires sorted input (engine auto-sorted copy for trace).
          </span>
          <button
            type="button"
            onClick={sortCurrentInput}
            className="border border-codec-amber bg-codec-amber px-2 py-0.5 text-[10px] font-bold text-black hover:opacity-90"
          >
            Sort input first
          </button>
        </div>
      )}
    </div>
  );
}
