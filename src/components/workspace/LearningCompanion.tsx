import { useLocusStore } from '../../store/useLocusStore';
import { TacticalPanel } from '../ui/CodecPrimitives';
import { CodeViewer } from './CodeViewer';
import { MetricsCard } from './MetricsCard';
import { TestModePanel } from './TestModePanel';

export function LearningCompanion() {
  const frames = useLocusStore((s) => s.frames);
  const frameIndex = useLocusStore((s) => s.frameIndex);
  const appMode = useLocusStore((s) => s.appMode);
  const frame = frames[frameIndex] ?? frames[0];

  if (appMode === 'test') {
    return (
      <TacticalPanel
        title="SCORE & CONCEPT QUIZ"
        meta="TEST COMPANION"
        className="h-full"
        bodyClassName="overflow-y-auto p-3"
      >
        <TestModePanel />
      </TacticalPanel>
    );
  }

  return (
    <TacticalPanel
      title="LEARNING COMPANION"
      meta={`TAG: ${frame.codeTag.toUpperCase()}`}
      className="h-full"
      bodyClassName="flex flex-col gap-3 overflow-y-auto p-3"
    >
      {/* Plain-English Narration Log */}
      <div className="border border-codec-line bg-codec-void/80 p-2.5">
        <div className="codec-label mb-1 !text-codec-amber">◈ STEP NARRATION</div>
        <p className="text-xs leading-relaxed text-codec-bright">{frame.narration}</p>
      </div>

      {/* Multi-Language Synced Code Viewer */}
      <div>
        <div className="codec-label mb-1.5">◈ SYNCED CODE IMPLEMENTATION</div>
        <CodeViewer activeTag={frame.codeTag} />
      </div>

      {/* Live Metrics & Complexity */}
      <div>
        <div className="codec-label mb-1.5">◈ LIVE TELEMETRY & COMPLEXITY</div>
        <MetricsCard frame={frame} />
      </div>
    </TacticalPanel>
  );
}
