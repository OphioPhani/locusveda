import { motion } from 'framer-motion';
import { ArrayVisualState, StepFrame } from '../../../types/algorithm';

interface Props {
  frame: StepFrame;
  state: ArrayVisualState;
  variant?: 'bars' | 'tiles';
  isTestMode: boolean;
  selectedFirstIndex: number | null;
  onElementClick?: (index: number) => void;
}

export function ArrayBarEngine({
  frame,
  state,
  variant = 'bars',
  isTestMode,
  selectedFirstIndex,
  onElementClick,
}: Props) {
  const { values, target, range, eliminated = [], labels = {} } = state;
  const maxVal = Math.max(...values, 1);

  const getVisualClasses = (idx: number) => {
    const isDone = frame.doneIndices.includes(idx);
    const isSwap = frame.swapOrRejectIndices.includes(idx);
    const isPivot = frame.pivotOrTargetIndices.includes(idx);
    const isActive = frame.activeIndices.includes(idx);
    const isSelectedFirst = selectedFirstIndex === idx;

    // Semantic priority: Red > Green > Yellow > Blue > Default
    let borderColor = 'border-codec-line';
    let bgColor = 'bg-codec-green/15';
    let textColor = 'text-codec-bright';
    let glow = '';

    if (isSwap) {
      borderColor = 'border-codec-red';
      bgColor = 'bg-codec-red/25';
      textColor = 'text-codec-red';
      glow = 'shadow-[0_0_14px_rgba(255,59,59,0.45)]';
    } else if (isDone) {
      borderColor = 'border-codec-green';
      bgColor = 'bg-codec-green/25';
      textColor = 'text-codec-bright';
      glow = 'shadow-[0_0_12px_rgba(51,255,119,0.35)]';
    } else if (isPivot) {
      borderColor = 'border-codec-amber';
      bgColor = 'bg-codec-amber/25';
      textColor = 'text-codec-amber';
      glow = 'shadow-[0_0_14px_rgba(250,204,21,0.4)]';
    } else if (isActive || isSelectedFirst) {
      borderColor = 'border-codec-blue';
      bgColor = 'bg-codec-blue/25';
      textColor = 'text-codec-blue';
      glow = 'shadow-[0_0_14px_rgba(56,189,248,0.4)]';
    }

    return { borderColor, bgColor, textColor, glow, isSelectedFirst };
  };

  return (
    <div className="flex h-full w-full flex-col justify-between gap-3 p-3">
      {/* Top status line: target or active range */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] tracking-[0.16em]">
        <div className="flex items-center gap-3">
          {target !== undefined && (
            <span className="border border-codec-amber/60 bg-codec-amber/10 px-2 py-0.5 text-codec-amber">
              TARGET: <b>{target}</b>
            </span>
          )}
          {range && (
            <span className="border border-codec-line bg-codec-panel2 px-2 py-0.5 text-codec-bright">
              RANGE: [{range[0]}..{range[1]}]
            </span>
          )}
        </div>
        <span className="text-[10px] text-codec-green/60">
          {isTestMode ? 'INTERACTIVE TEST: CLICK ELEMENT(S)' : `N = ${values.length}`}
        </span>
      </div>

      {variant === 'tiles' ? (
        /* Searching Techniques: Uniform Equal-Height Array Boxes / Tiles */
        <div className="flex flex-1 flex-col items-center justify-center overflow-x-auto py-4">
          <div className="flex w-full max-w-4xl items-end justify-center gap-1.5 sm:gap-2.5">
            {values.map((val, idx) => {
              const isEliminated = eliminated.includes(idx);
              const { borderColor, bgColor, textColor, glow } = getVisualClasses(idx);
              const pointerLabel = labels[idx];

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => isTestMode && onElementClick?.(idx)}
                  disabled={!isTestMode}
                  className={`flex flex-1 min-w-[44px] max-w-[74px] flex-col items-center transition-opacity ${
                    isEliminated ? 'opacity-25' : 'opacity-100'
                  } ${isTestMode ? 'cursor-pointer hover:-translate-y-0.5' : 'cursor-default'}`}
                >
                  {/* Uniform horizontal pointer track above tiles */}
                  <div className="mb-2 flex h-6 items-center justify-center">
                    {pointerLabel && (
                      <span className="whitespace-nowrap border border-codec-amber/70 bg-codec-void px-1.5 py-0.5 text-[9px] font-bold tracking-[0.12em] text-codec-amber uppercase">
                        {pointerLabel}
                      </span>
                    )}
                  </div>

                  {/* Equal-height tile box */}
                  <div
                    className={`flex h-16 sm:h-20 w-full items-center justify-center border transition-colors ${borderColor} ${bgColor} ${glow}`}
                  >
                    <span className={`text-sm sm:text-base font-bold tabular-nums ${textColor}`}>
                      {val}
                    </span>
                  </div>

                  {/* Aligned index label below */}
                  <span className="mt-2 text-[10px] tabular-nums text-codec-green/60">
                    [{idx}]
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Sorting Techniques: Variable-Height Proportional Bars */
        <div className="relative flex flex-1 items-end justify-center gap-1.5 sm:gap-2.5 pt-8 pb-2">
          {values.map((val, idx) => {
            const isEliminated = eliminated.includes(idx);
            const { borderColor, bgColor, textColor, glow, isSelectedFirst } = getVisualClasses(idx);
            const heightPct = Math.max(18, Math.round((Math.max(val, 1) / maxVal) * 100));

            return (
              <motion.button
                key={idx}
                type="button"
                layout
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                onClick={() => isTestMode && onElementClick?.(idx)}
                disabled={!isTestMode}
                className={`group relative flex flex-1 max-w-[68px] flex-col items-center justify-end transition-opacity ${
                  isEliminated ? 'opacity-25' : 'opacity-100'
                } ${isTestMode ? 'cursor-pointer hover:-translate-y-0.5' : 'cursor-default'}`}
                style={{ height: '100%' }}
              >
                {labels[idx] && (
                  <span className="mb-1 whitespace-nowrap border border-codec-amber/60 bg-codec-void px-1.5 py-0.5 text-[9px] tracking-[0.14em] text-codec-amber">
                    {labels[idx]}
                  </span>
                )}
                {isSelectedFirst && (
                  <span className="mb-1 border border-codec-blue bg-codec-blue/20 px-1 text-[9px] text-codec-blue">
                    PICKED
                  </span>
                )}

                <div
                  className={`flex w-full items-start justify-center border pt-1.5 transition-colors ${borderColor} ${bgColor} ${glow}`}
                  style={{ height: `${heightPct}%` }}
                >
                  <span className={`text-xs sm:text-sm font-bold tabular-nums ${textColor}`}>
                    {val}
                  </span>
                </div>

                <span className="mt-1.5 text-[10px] tabular-nums text-codec-green/55">
                  [{idx}]
                </span>
              </motion.button>
            );
          })}
        </div>
      )}
    </div>
  );
}
