import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, GraduationCap, Swords, X } from 'lucide-react';
import { getAlgoMeta } from '../../algorithms/registry';
import { useLocusStore } from '../../store/useLocusStore';
import { formatDoomDialogue } from '../../utils/doomVoice';
import { DoomMaskIcon } from '../ui/DoomMaskIcon';
import { DoomPortrait } from './DoomPortrait';

class DoomErrorBoundary extends React.Component<
  { onClose: () => void; children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { onClose: () => void; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Unknown render error' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 mx-auto w-full max-w-[720px] px-3">
          <div className="pointer-events-auto codec-panel codec-corner flex items-center justify-between gap-3 border-codec-red/70 bg-codec-panel/95 p-3 text-xs">
            <span className="text-codec-red">
              DOOM // Walkthrough recovery: {this.state.message}
            </span>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                this.props.onClose();
              }}
              className="codec-btn px-2.5 py-1 text-[10px]"
            >
              Close
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function DoomWalkthroughInner() {
  const doomOpen = useLocusStore((s) => s.doomWalkthroughOpen);
  const algoId = useLocusStore((s) => s.algoId);
  const frames = useLocusStore((s) => s.frames);
  const frameIndex = useLocusStore((s) => s.frameIndex);
  const setDoomWalkthroughOpen = useLocusStore((s) => s.setDoomWalkthroughOpen);
  const stepForward = useLocusStore((s) => s.stepForward);
  const stepBackward = useLocusStore((s) => s.stepBackward);
  const setAppMode = useLocusStore((s) => s.setAppMode);

  const meta = getAlgoMeta(algoId);
  const safeFrames = Array.isArray(frames) && frames.length > 0 ? frames : [];
  const clampedIdx = Math.max(0, Math.min(safeFrames.length - 1, frameIndex));
  const frame = safeFrames[clampedIdx];

  const dialogue = frame
    ? formatDoomDialogue(meta, frame, clampedIdx, safeFrames.length)
    : { pose: 'arms-crossed' as const, poseLabel: 'BRIEFING', line: `Observe ${meta.name}.`, isFinal: false };

  const [typedCount, setTypedCount] = useState(0);
  const isTyping = typedCount < dialogue.line.length;

  useEffect(() => {
    if (!doomOpen) return;
    setTypedCount(0);
  }, [doomOpen, clampedIdx, algoId, dialogue.line]);

  useEffect(() => {
    if (!doomOpen || !isTyping) return;
    const id = window.setInterval(() => {
      setTypedCount((c) => Math.min(dialogue.line.length, c + 3));
    }, 18);
    return () => window.clearInterval(id);
  }, [doomOpen, isTyping, dialogue.line]);

  useEffect(() => {
    if (!doomOpen) return;
    const onAdvance = () => {
      if (typedCount < dialogue.line.length) {
        setTypedCount(dialogue.line.length);
      } else if (clampedIdx < safeFrames.length - 1) {
        stepForward();
      }
    };
    window.addEventListener('doom-advance', onAdvance);
    return () => window.removeEventListener('doom-advance', onAdvance);
  }, [doomOpen, typedCount, dialogue.line.length, clampedIdx, safeFrames.length, stepForward]);

  if (!doomOpen || !frame) return null;

  const visibleText = dialogue.line.slice(0, typedCount);

  const handleAdvanceOrFinishLine = () => {
    if (isTyping) {
      setTypedCount(dialogue.line.length);
    } else if (clampedIdx < safeFrames.length - 1) {
      stepForward();
    }
  };

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-2 z-40 mx-auto w-full max-w-[1040px] px-3 sm:bottom-4"
      role="region"
      aria-label="Doctor Doom Walkthrough"
    >
      <div className="pointer-events-auto codec-panel codec-corner border-codec-green/65 bg-codec-panel/95 p-3 shadow-[0_0_28px_rgba(0,0,0,0.75),0_0_20px_var(--glow-ambient)] backdrop-blur-md">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          {/* Doom Character Art */}
          <DoomPortrait />

          {/* Dialogue HUD */}
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-2.5">
            {/* Speaker Header */}
            <div className="flex items-center justify-between gap-2 border-b border-codec-dimline pb-1.5">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center border border-codec-green/60 bg-codec-green/10 p-0.5">
                  <DoomMaskIcon className="h-4 w-4 text-codec-green" />
                </span>
                <span className="text-xs font-bold tracking-[0.2em] text-codec-bright phosphor">
                  DOOM //
                </span>
                <span className="border border-codec-amber/50 bg-codec-amber/10 px-1.5 py-0.5 text-[9px] tracking-[0.16em] text-codec-amber">
                  {dialogue.poseLabel}
                </span>
                <span className="hidden text-[10px] tracking-[0.14em] text-codec-green/60 sm:inline">
                  STEP {clampedIdx + 1}/{safeFrames.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setDoomWalkthroughOpen(false)}
                className="codec-btn flex items-center gap-1 px-2 py-1 text-[10px]"
              >
                <X size={12} />
                Skip / Close
              </button>
            </div>

            {/* Typewriter Dialogue Body (click to finish immediately) */}
            <div
              onClick={handleAdvanceOrFinishLine}
              className="min-h-[68px] cursor-pointer select-none border border-codec-dimline bg-codec-void/75 px-3 py-2 text-xs sm:text-sm leading-relaxed text-codec-bright"
              title={isTyping ? 'Click to complete text' : 'Click to advance'}
            >
              {visibleText}
              {isTyping && (
                <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-blink bg-codec-green align-middle" />
              )}
            </div>

            {/* Controls or Final Summary CTA */}
            {dialogue.isFinal && !isTyping ? (
              <div className="flex flex-wrap items-center justify-between gap-2 border border-codec-green/50 bg-codec-green/10 px-3 py-2">
                <span className="text-[11px] font-bold tracking-[0.14em] text-codec-green">
                  ✓ EXPLANATION COMPLETE · READY TO PROVE YOUR MASTERY?
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={stepBackward}
                    disabled={clampedIdx <= 0}
                    className="codec-btn flex items-center gap-1 px-2.5 py-1 text-[10px]"
                  >
                    <ArrowLeft size={12} /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setAppMode('test')}
                    className="codec-btn codec-btn-solid flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold"
                  >
                    <GraduationCap size={13} />
                    Test Yourself
                  </button>
                  <button
                    type="button"
                    onClick={() => setAppMode('race')}
                    className="codec-btn flex items-center gap-1.5 px-3 py-1 text-[10px]"
                  >
                    <Swords size={13} />
                    Race Mode
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] tracking-[0.12em] text-codec-green/60">
                  {isTyping
                    ? 'Click dialogue or press SPACE to reveal'
                    : 'SPACE / ENTER / → to advance · ← to rewind'}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={clampedIdx <= 0}
                    onClick={stepBackward}
                    className="codec-btn flex items-center gap-1 px-3 py-1 text-[10px]"
                  >
                    <ArrowLeft size={12} />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleAdvanceOrFinishLine}
                    className="codec-btn codec-btn-solid flex items-center gap-1 px-3.5 py-1 text-[10px] font-bold"
                  >
                    {isTyping ? 'Reveal' : 'Next'}
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function DoomWalkthroughOverlay() {
  const setDoomWalkthroughOpen = useLocusStore((s) => s.setDoomWalkthroughOpen);
  return (
    <DoomErrorBoundary onClose={() => setDoomWalkthroughOpen(false)}>
      <DoomWalkthroughInner />
    </DoomErrorBoundary>
  );
}
