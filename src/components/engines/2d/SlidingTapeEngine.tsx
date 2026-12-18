import { StepFrame, TapeVisualState } from '../../../types/algorithm';

interface Props {
  frame: StepFrame;
  state: TapeVisualState;
  isTestMode: boolean;
  onConfirmStep?: () => void;
}

export function SlidingTapeEngine({ frame, state, isTestMode, onConfirmStep }: Props) {
  const { text, pattern, offset, compareIndex, matches, auxTable } = state;
  const chars = text.split('');
  const patChars = pattern.split('');

  return (
    <div className="flex h-full w-full flex-col justify-center gap-5 overflow-x-auto p-4">
      {/* Text + Pattern Aligned Tape */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="codec-label">TEXT TAPE (N={text.length}) · SHIFT={offset}</span>
          <span className="text-[11px] text-codec-green">
            MATCHES: [{matches.length > 0 ? matches.join(', ') : 'none'}]
          </span>
        </div>

        {/* Text Row */}
        <div className="flex gap-1">
          {chars.map((ch, idx) => {
            const isMatched = matches.some((m) => idx >= m && idx < m + pattern.length);
            const isActive = frame.activeIndices.includes(idx);
            const isReject = frame.swapOrRejectIndices.includes(idx);
            const isPivot = frame.pivotOrTargetIndices.includes(idx);
            const isDone = frame.doneIndices.includes(idx);

            let cls = 'border-codec-dimline bg-codec-panel text-codec-bright';
            if (isReject) cls = 'border-codec-red bg-codec-red/25 text-codec-red';
            else if (isActive) cls = 'border-codec-blue bg-codec-blue/25 text-codec-blue';
            else if (isPivot) cls = 'border-codec-amber bg-codec-amber/25 text-codec-amber';
            else if (isDone || isMatched) cls = 'border-codec-green bg-codec-green/20 text-codec-green';

            return (
              <div key={idx} className="flex flex-col items-center">
                <span className="mb-0.5 text-[9px] text-codec-green/45">{idx}</span>
                <div className={`flex h-9 w-8 items-center justify-center border text-sm font-bold ${cls}`}>
                  {ch}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sliding Pattern Row */}
        <div className="flex gap-1">
          {chars.map((_, idx) => {
            const patPos = idx - offset;
            const inPat = patPos >= 0 && patPos < patChars.length;
            const isCmp = compareIndex !== undefined && patPos === compareIndex;
            if (!inPat) {
              return <div key={idx} className="h-9 w-8 shrink-0" />;
            }
            return (
              <div
                key={idx}
                className={`flex h-9 w-8 shrink-0 items-center justify-center border text-sm font-bold transition-all ${
                  isCmp
                    ? 'border-codec-amber bg-codec-amber/25 text-codec-amber shadow-[0_0_10px_rgba(250,204,21,0.35)]'
                    : 'border-codec-line bg-codec-panel2 text-codec-bright'
                }`}
              >
                {patChars[patPos]}
              </div>
            );
          })}
        </div>
      </div>

      {/* Auxiliary Table (LPS / Rolling Hash / Bad Char) */}
      {auxTable && (
        <div className="border border-codec-dimline bg-codec-void/70 p-3">
          <div className="codec-label mb-2 !text-codec-amber">◈ {auxTable.title}</div>
          <div className="flex flex-wrap gap-1">
            {auxTable.headers.map((h, i) => (
              <div key={i} className="flex min-w-[40px] flex-col border border-codec-dimline text-center">
                <span className="border-b border-codec-dimline bg-codec-panel2 px-2 py-0.5 text-[10px] text-codec-green/70">
                  {h}
                </span>
                <span className="px-2 py-1 text-xs font-bold text-codec-bright">
                  {auxTable.values[i]}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {isTestMode && (
        <div>
          <button
            type="button"
            onClick={() => onConfirmStep?.()}
            className="codec-btn px-4 py-1.5 text-xs"
          >
            ▶ Verify & Advance Shift
          </button>
        </div>
      )}
    </div>
  );
}
