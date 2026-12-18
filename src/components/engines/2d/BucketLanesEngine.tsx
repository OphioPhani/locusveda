import { motion } from 'framer-motion';
import { BucketVisualState, StepFrame } from '../../../types/algorithm';

interface Props {
  frame: StepFrame;
  state: BucketVisualState;
  isTestMode: boolean;
  onBucketClick?: (bucketIdx: number) => void;
}

export function BucketLanesEngine({ frame, state, isTestMode, onBucketClick }: Props) {
  const { input, buckets, output, activeBucket, hashFormula } = state;

  return (
    <div className="flex h-full w-full flex-col gap-3 overflow-y-auto p-3">
      {/* Formula + Input Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border border-codec-dimline bg-codec-void/70 px-3 py-2">
        <span className="text-[11px] tracking-[0.14em] text-codec-amber">
          {hashFormula ?? 'LANE DISTRIBUTION'}
        </span>
        <div className="flex flex-wrap items-center gap-1">
          <span className="codec-label mr-1">IN:</span>
          {input.map((v, i) => {
            const isActive = frame.activeIndices.includes(i);
            const isReject = frame.swapOrRejectIndices.includes(i);
            return (
              <span
                key={i}
                className={`border px-1.5 py-0.5 text-xs tabular-nums ${
                  isReject
                    ? 'border-codec-red bg-codec-red/20 text-codec-red'
                    : isActive
                      ? 'border-codec-blue bg-codec-blue/25 text-codec-blue'
                      : 'border-codec-dimline bg-codec-panel text-codec-bright'
                }`}
              >
                {v}
              </span>
            );
          })}
        </div>
      </div>

      {/* Bucket / Hash Slot Grid */}
      <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
        {buckets.map((bucket, idx) => {
          const key = `b-${idx}`;
          const isPivot = frame.pivotOrTargetIndices.includes(key) || activeBucket === idx;
          const isReject = frame.swapOrRejectIndices.includes(key);
          const isDone = frame.doneIndices.includes(key);

          let border = 'border-codec-dimline';
          if (isReject) border = 'border-codec-red shadow-[0_0_12px_rgba(255,59,59,0.35)]';
          else if (isPivot) border = 'border-codec-amber shadow-[0_0_12px_rgba(250,204,21,0.35)]';
          else if (isDone) border = 'border-codec-green';

          return (
            <button
              key={idx}
              type="button"
              disabled={!isTestMode}
              onClick={() => isTestMode && onBucketClick?.(idx)}
              className={`flex flex-col border bg-codec-panel/80 p-2 text-left transition-all ${border} ${
                isTestMode ? 'cursor-pointer hover:border-codec-blue' : 'cursor-default'
              }`}
            >
              <div className="mb-1.5 flex items-center justify-between border-b border-codec-dimline pb-1">
                <span className="text-[10px] tracking-[0.14em] text-codec-green/80 uppercase">
                  {bucket.label}
                </span>
                <span className="text-[10px] text-codec-green/45">#{idx}</span>
              </div>
              <div className="flex flex-1 flex-col gap-1">
                {bucket.items.length === 0 ? (
                  <span className="text-[10px] italic text-codec-green/30">empty</span>
                ) : (
                  bucket.items.map((item, j) => (
                    <motion.div
                      key={`${idx}-${j}-${item.value}`}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-between border border-codec-green/35 bg-codec-green/10 px-2 py-1 text-xs text-codec-bright"
                    >
                      <span className="font-bold tabular-nums">{item.value}</span>
                      {item.key && <span className="text-[9px] text-codec-green/60">{item.key}</span>}
                    </motion.div>
                  ))
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Output Strip */}
      {output && output.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 border border-codec-green/40 bg-codec-green/5 px-3 py-2">
          <span className="codec-label mr-1 !text-codec-green">OUT:</span>
          {output.map((v, i) => (
            <span
              key={i}
              className="border border-codec-green/60 bg-codec-green/20 px-2 py-0.5 text-xs font-bold tabular-nums text-codec-bright"
            >
              {v}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
