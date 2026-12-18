import { AlgorithmMeta, StepFrame } from '../types/algorithm';

export type DoomPose = 'arms-crossed' | 'throne' | 'magic';

export interface DoomDialogue {
  pose: DoomPose;
  poseLabel: string;
  line: string;
  isFinal: boolean;
}

/**
 * Formats any algorithm StepFrame into Doctor Doom's authoritative voice
 * and picks the matching character pose (arms-crossed / magic / throne).
 */
export function formatDoomDialogue(
  meta: AlgorithmMeta,
  frame: StepFrame,
  frameIndex: number,
  totalFrames: number
): DoomDialogue {
  const isFirst = frameIndex === 0;
  const isFinal = frameIndex >= totalFrames - 1;

  if (isFinal) {
    return {
      pose: 'throne',
      poseLabel: 'STRATEGY & COMPLEXITY',
      line: `${frame.narration} Witness the precision: ${meta.complexity.average} average, ${meta.complexity.worst} worst-case, ${meta.complexity.space} space. Total operations: ${frame.metrics.comparisons} comparisons, ${frame.metrics.writes} writes.`,
      isFinal: true,
    };
  }

  if (isFirst) {
    return {
      pose: 'arms-crossed',
      poseLabel: 'COMMAND BRIEFING',
      line: `Observe ${meta.name}. ${frame.narration}`,
      isFinal: false,
    };
  }

  const hasSwapOrReject = frame.swapOrRejectIndices.length > 0;
  const hasPivotOrDone =
    frame.pivotOrTargetIndices.length > 0 ||
    frame.codeTag === 'swap' ||
    frame.codeTag === 'pivot-swap' ||
    frame.codeTag === 'found' ||
    frame.codeTag === 'match' ||
    frame.codeTag === 'augment' ||
    frame.codeTag === 'merge';

  if (hasSwapOrReject || hasPivotOrDone) {
    return {
      pose: 'magic',
      poseLabel: 'ARCANE EXECUTION',
      line: `${frame.narration}`,
      isFinal: false,
    };
  }

  return {
    pose: 'arms-crossed',
    poseLabel: 'ANALYSIS',
    line: frame.narration,
    isFinal: false,
  };
}
