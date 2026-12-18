import {
  CheckCircle,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Undo2,
} from 'lucide-react';
import { useLocusStore } from '../../store/useLocusStore';
import { SemanticLegend } from '../ui/CodecPrimitives';
import { DoomMaskIcon } from '../ui/DoomMaskIcon';

const SPEEDS = [0.25, 0.5, 1, 2, 4];

export function ControlsBar() {
  const appMode = useLocusStore((s) => s.appMode);
  const frames = useLocusStore((s) => s.frames);
  const frameIndex = useLocusStore((s) => s.frameIndex);
  const isPlaying = useLocusStore((s) => s.isPlaying);
  const speed = useLocusStore((s) => s.speed);
  const doomWalkthroughOpen = useLocusStore((s) => s.doomWalkthroughOpen);

  const togglePlay = useLocusStore((s) => s.togglePlay);
  const stepBackward = useLocusStore((s) => s.stepBackward);
  const stepForward = useLocusStore((s) => s.stepForward);
  const resetPlayback = useLocusStore((s) => s.resetPlayback);
  const setFrameIndex = useLocusStore((s) => s.setFrameIndex);
  const setSpeed = useLocusStore((s) => s.setSpeed);
  const toggleDoomWalkthrough = useLocusStore((s) => s.toggleDoomWalkthrough);

  // Test mode state
  const testSubMode = useLocusStore((s) => s.testSubMode);
  const useCustomValues = useLocusStore((s) => s.useCustomValues);
  const hintShown = useLocusStore((s) => s.hintShown);
  const testFeedback = useLocusStore((s) => s.testFeedback);
  const testCompleted = useLocusStore((s) => s.testCompleted);
  const testHistory = useLocusStore((s) => s.testHistory);
  const setTestSubMode = useLocusStore((s) => s.setTestSubMode);
  const toggleUseCustomValues = useLocusStore((s) => s.toggleUseCustomValues);
  const showHint = useLocusStore((s) => s.showHint);
  const undoTestMove = useLocusStore((s) => s.undoTestMove);
  const resetTestSession = useLocusStore((s) => s.resetTestSession);
  const confirmTestStep = useLocusStore((s) => s.confirmTestStep);

  const frame = frames[frameIndex];

  if (appMode === 'test') {
    const expected = frame?.expectedAction;
    return (
      <div className="flex flex-col gap-2 border-t border-codec-dimline bg-codec-panel2/90 px-3 py-2.5">
        {/* Prompt Banner */}
        <div className="flex flex-wrap items-center justify-between gap-2 border border-codec-amber/50 bg-codec-amber/10 px-3 py-1.5">
          <div className="text-xs text-codec-bright">
            <span className="mr-2 font-bold text-codec-amber">PROMPT:</span>
            {testCompleted
              ? 'All interactive trace steps completed! Complete the Concept Quiz on the right.'
              : expected?.prompt ?? 'Inspect this step and click Submit / Next Step to proceed.'}
          </div>
          {hintShown && expected?.hint && (
            <span className="text-[11px] text-codec-blue">HINT: {expected.hint}</span>
          )}
        </div>

        {/* Feedback Toast */}
        {testFeedback && (
          <div
            className={`border px-2.5 py-1 text-[11px] ${
              testFeedback.tone === 'ok'
                ? 'border-codec-green bg-codec-green/10 text-codec-green'
                : testFeedback.tone === 'bad'
                  ? 'border-codec-red bg-codec-red/10 text-codec-red'
                  : 'border-codec-blue bg-codec-blue/10 text-codec-blue'
            }`}
          >
            {testFeedback.message}
          </div>
        )}

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleUseCustomValues(true)}
              className={`codec-btn px-2 py-1 text-[10px] ${useCustomValues ? 'codec-btn-solid' : ''}`}
            >
              My values
            </button>
            <button
              type="button"
              onClick={() => toggleUseCustomValues(false)}
              className={`codec-btn px-2 py-1 text-[10px] ${!useCustomValues ? 'codec-btn-solid' : ''}`}
            >
              Random set
            </button>

            <span className="mx-1 h-4 w-px bg-codec-line" />

            <button
              type="button"
              onClick={() => setTestSubMode('guided')}
              className={`codec-btn px-2 py-1 text-[10px] ${testSubMode === 'guided' ? 'codec-btn-solid' : ''}`}
            >
              Guided Practice
            </button>
            <button
              type="button"
              onClick={() => setTestSubMode('exam')}
              className={`codec-btn px-2 py-1 text-[10px] ${testSubMode === 'exam' ? 'codec-btn-solid' : ''}`}
            >
              Exam Mode
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={undoTestMove}
              disabled={testHistory.length === 0}
              className="codec-btn flex items-center gap-1 px-2.5 py-1 text-[10px]"
            >
              <Undo2 size={12} /> Undo
            </button>
            <button
              type="button"
              onClick={showHint}
              disabled={!expected || testCompleted}
              className="codec-btn flex items-center gap-1 px-2.5 py-1 text-[10px]"
            >
              <HelpCircle size={12} /> Hint
            </button>
            <button
              type="button"
              onClick={resetTestSession}
              className="codec-btn flex items-center gap-1 px-2.5 py-1 text-[10px]"
            >
              <RotateCcw size={12} /> Restart
            </button>
            {(!expected || expected.type === 'confirm-step') && !testCompleted && (
              <button
                type="button"
                onClick={confirmTestStep}
                className="codec-btn codec-btn-solid flex items-center gap-1 px-3 py-1 text-[10px]"
              >
                <CheckCircle size={12} /> Submit / Check
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Visualize Mode Controls
  return (
    <div className="flex flex-col gap-2 border-t border-codec-dimline bg-codec-panel2/90 px-3 py-2.5">
      {/* Frame scrubber */}
      <div className="flex items-center gap-3">
        <span className="text-[10px] tabular-nums text-codec-green/75">
          STEP {frameIndex + 1}/{frames.length}
        </span>
        <input
          type="range"
          min={0}
          max={Math.max(0, frames.length - 1)}
          value={frameIndex}
          onChange={(e) => setFrameIndex(Number(e.target.value))}
          aria-label="Step scrubber"
          className="h-1.5 flex-1 cursor-pointer accent-codec-green"
        />
      </div>

      {/* Transport & Speed + Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={resetPlayback}
            className="codec-btn flex items-center gap-1 px-2 py-1.5 text-[10px]"
            title="Reset to start (R)"
            aria-label="Reset playback"
          >
            <RotateCcw size={13} />
            <kbd className="hidden sm:inline opacity-60 text-[9px]">R</kbd>
          </button>
          <button
            type="button"
            onClick={stepBackward}
            disabled={frameIndex <= 0}
            className="codec-btn flex items-center gap-1 px-2 py-1.5 text-[10px]"
            title="Step Backward (Left Arrow)"
            aria-label="Step Backward"
          >
            <SkipBack size={13} />
            <kbd className="hidden md:inline opacity-60 text-[9px]">←</kbd>
          </button>
          <button
            type="button"
            onClick={toggleDoomWalkthrough}
            title="Doctor Doom Visual Novel Walkthrough (D)"
            className={`codec-btn flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-bold ${
              doomWalkthroughOpen ? 'codec-btn-solid' : 'border-codec-green/70'
            }`}
          >
            <DoomMaskIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">DOOM EXPLAINS</span>
            <kbd className="hidden md:inline rounded border border-current/30 px-1 text-[9px]">D</kbd>
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className="codec-btn codec-btn-solid flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-bold"
            title="Play / Pause (Space)"
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            {isPlaying ? 'Pause' : 'Play'}
            <kbd className="hidden sm:inline rounded border border-current/30 px-1 text-[9px]">SPACE</kbd>
          </button>
          <button
            type="button"
            onClick={stepForward}
            disabled={frameIndex >= frames.length - 1}
            className="codec-btn flex items-center gap-1 px-2 py-1.5 text-[10px]"
            title="Step Forward (Right Arrow)"
            aria-label="Step Forward"
          >
            <kbd className="hidden md:inline opacity-60 text-[9px]">→</kbd>
            <SkipForward size={13} />
          </button>

          <div className="ml-2 flex items-center gap-1">
            <span className="codec-label mr-1">SPEED:</span>
            {SPEEDS.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpeed(sp)}
                className={`codec-btn px-1.5 py-0.5 text-[10px] ${
                  speed === sp ? 'codec-btn-solid font-bold' : ''
                }`}
              >
                {sp}x
              </button>
            ))}
          </div>
        </div>

        <SemanticLegend />
      </div>
    </div>
  );
}
