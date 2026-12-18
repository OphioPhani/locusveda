import { getAlgoMeta } from '../../algorithms/registry';
import { StepFrame } from '../../types/algorithm';
import { useLocusStore } from '../../store/useLocusStore';

export function MetricsCard({ frame }: { frame: StepFrame }) {
  const algoId = useLocusStore((s) => s.algoId);
  const meta = getAlgoMeta(algoId);
  const { complexity } = meta;

  return (
    <div className="space-y-2 text-xs">
      {/* Live counters */}
      <div className="grid grid-cols-3 gap-1.5">
        <div className="border border-codec-dimline bg-codec-void/70 p-2">
          <div className="codec-label !text-[9px]">COMPARISONS</div>
          <div className="mt-0.5 text-base font-bold tabular-nums text-codec-blue">
            {frame.metrics.comparisons}
          </div>
        </div>
        <div className="border border-codec-dimline bg-codec-void/70 p-2">
          <div className="codec-label !text-[9px]">WRITES / OPS</div>
          <div className="mt-0.5 text-base font-bold tabular-nums text-codec-amber">
            {frame.metrics.writes}
          </div>
        </div>
        <div className="border border-codec-dimline bg-codec-void/70 p-2">
          <div className="codec-label !text-[9px]">AUX SPACE</div>
          <div className="mt-0.5 text-sm font-bold tabular-nums text-codec-bright">
            {frame.metrics.auxSpace}
          </div>
        </div>
      </div>

      {/* Big-O Complexity Table */}
      <div className="border border-codec-dimline bg-codec-void/50 p-2">
        <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
          <div className="flex justify-between">
            <span className="text-codec-green/60">Best:</span>
            <span className="font-bold text-codec-green">{complexity.best}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-codec-green/60">Average:</span>
            <span className="font-bold text-codec-blue">{complexity.average}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-codec-green/60">Worst:</span>
            <span className="font-bold text-codec-red">{complexity.worst}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-codec-green/60">Space:</span>
            <span className="font-bold text-codec-bright">{complexity.space}</span>
          </div>
        </div>
        {(complexity.stable || complexity.inPlace) && (
          <div className="mt-1.5 flex items-center gap-3 border-t border-codec-dimline pt-1.5 text-[10px]">
            {complexity.stable && (
              <span>
                STABLE: <b className="text-codec-amber">{complexity.stable}</b>
              </span>
            )}
            {complexity.inPlace && (
              <span>
                IN-PLACE: <b className="text-codec-amber">{complexity.inPlace}</b>
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
