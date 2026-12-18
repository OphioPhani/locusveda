import { useEffect, useState } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Swords,
  Trophy,
} from 'lucide-react';
import { getAlgoMeta } from '../../algorithms/registry';
import { useLocusStore } from '../../store/useLocusStore';
import { getRaceCompatibleAlgos, RACE_CATEGORIES } from '../../utils/raceConfig';
import { StepFrame } from '../../types/algorithm';
import { SemanticLegend, TacticalPanel } from '../ui/CodecPrimitives';
import { ArrayBarEngine } from '../engines/2d/ArrayBarEngine';
import { GraphTreeEngine } from '../engines/2d/GraphTreeEngine';

const SPEEDS = [0.25, 0.5, 1, 2, 4];

function renderLaneVisual(frame: StepFrame, isSearch: boolean) {
  const st = frame.state;
  if (st.kind === 'array') {
    return (
      <ArrayBarEngine
        frame={frame}
        state={st}
        variant={isSearch ? 'tiles' : 'bars'}
        isTestMode={false}
        selectedFirstIndex={null}
      />
    );
  }
  if (st.kind === 'graph') {
    return <GraphTreeEngine frame={frame} state={st} isTestMode={false} />;
  }
  return null;
}

export function RaceWorkspace() {
  const raceCategory = useLocusStore((s) => s.raceCategory);
  const raceAlgoA = useLocusStore((s) => s.raceAlgoA);
  const raceAlgoB = useLocusStore((s) => s.raceAlgoB);
  const raceInput = useLocusStore((s) => s.raceInput);
  const raceFramesA = useLocusStore((s) => s.raceFramesA);
  const raceFramesB = useLocusStore((s) => s.raceFramesB);
  const raceStep = useLocusStore((s) => s.raceStep);
  const racePlaying = useLocusStore((s) => s.racePlaying);
  const speed = useLocusStore((s) => s.speed);

  const setRaceCategory = useLocusStore((s) => s.setRaceCategory);
  const setRaceAlgos = useLocusStore((s) => s.setRaceAlgos);
  const setRaceInput = useLocusStore((s) => s.setRaceInput);
  const applyRacePreset = useLocusStore((s) => s.applyRacePreset);
  const setRaceStep = useLocusStore((s) => s.setRaceStep);
  const raceStepForward = useLocusStore((s) => s.raceStepForward);
  const raceStepBackward = useLocusStore((s) => s.raceStepBackward);
  const resetRace = useLocusStore((s) => s.resetRace);
  const toggleRacePlay = useLocusStore((s) => s.toggleRacePlay);
  const setSpeed = useLocusStore((s) => s.setSpeed);

  const [arrayText, setArrayText] = useState(raceInput.array.join(', '));
  const [targetText, setTargetText] = useState(String(raceInput.target));

  useEffect(() => {
    setArrayText(raceInput.array.join(', '));
    setTargetText(String(raceInput.target));
  }, [raceInput.array, raceInput.target, raceCategory]);

  const compatible = getRaceCompatibleAlgos(raceCategory);
  const metaA = getAlgoMeta(raceAlgoA);
  const metaB = getAlgoMeta(raceAlgoB);

  const totalA = raceFramesA.length;
  const totalB = raceFramesB.length;
  const maxSteps = Math.max(totalA, totalB);

  const idxA = Math.min(raceStep, totalA - 1);
  const idxB = Math.min(raceStep, totalB - 1);
  const frameA = raceFramesA[idxA] ?? raceFramesA[0];
  const frameB = raceFramesB[idxB] ?? raceFramesB[0];

  const doneA = raceStep >= totalA - 1;
  const doneB = raceStep >= totalB - 1;
  const bothDone = doneA && doneB;

  const winner: 'A' | 'B' | 'TIE' | null =
    totalA < totalB && doneA
      ? 'A'
      : totalB < totalA && doneB
        ? 'B'
        : totalA === totalB && bothDone
          ? 'TIE'
          : null;

  const pctA = Math.round(((idxA + 1) / Math.max(1, totalA)) * 100);
  const pctB = Math.round(((idxB + 1) / Math.max(1, totalB)) * 100);

  const commitArray = (raw: string) => {
    const nums = raw
      .split(/[\s,]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && Number.isFinite(n))
      .slice(0, 14);
    if (nums.length >= 2) {
      setRaceInput({ array: nums });
    }
  };

  return (
    <TacticalPanel
      title="SIDE-BY-SIDE RACE MODE"
      meta={`${metaA.name.toUpperCase()} VS ${metaB.name.toUpperCase()}`}
      className="h-full"
      bodyClassName="flex flex-col overflow-hidden p-0"
    >
      {/* Shared Race Configuration & Input Bar */}
      <div className="flex flex-col gap-2 border-b border-codec-dimline bg-codec-panel2/80 px-3 py-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Category switcher */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="codec-label flex items-center gap-1 !text-codec-amber">
              <Swords size={12} /> CATEGORY:
            </span>
            {RACE_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setRaceCategory(c.id)}
                className={`codec-btn px-2.5 py-1 text-[10px] ${
                  raceCategory === c.id ? 'codec-btn-solid font-bold' : ''
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Algorithm Pickers */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <label className="flex items-center gap-1.5">
              <span className="codec-label !text-codec-blue">LANE A:</span>
              <select
                value={raceAlgoA}
                onChange={(e) => setRaceAlgos(e.target.value, raceAlgoB)}
                className="codec-input px-2 py-1 text-xs"
              >
                {compatible.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </label>
            <span className="text-[10px] font-bold text-codec-amber">VS</span>
            <label className="flex items-center gap-1.5">
              <span className="codec-label !text-codec-amber">LANE B:</span>
              <select
                value={raceAlgoB}
                onChange={(e) => setRaceAlgos(raceAlgoA, e.target.value)}
                className="codec-input px-2 py-1 text-xs"
              >
                {compatible.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Shared Dataset Toolbar */}
        {raceCategory !== 'graphs' ? (
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="codec-label">SHARED DATA:</span>
              <input
                type="text"
                value={arrayText}
                onChange={(e) => setArrayText(e.target.value)}
                onBlur={() => commitArray(arrayText)}
                onKeyDown={(e) => e.key === 'Enter' && commitArray(arrayText)}
                className="codec-input w-48 sm:w-64 px-2 py-1 text-xs"
              />
              <button
                type="button"
                onClick={() => commitArray(arrayText)}
                className="codec-btn px-2 py-1 text-[10px]"
              >
                Apply
              </button>
            </div>

            {raceCategory === 'searching' && (
              <div className="flex items-center gap-1.5">
                <span className="codec-label">TARGET:</span>
                <input
                  type="number"
                  value={targetText}
                  onChange={(e) => {
                    setTargetText(e.target.value);
                    const n = Number(e.target.value);
                    if (!Number.isNaN(n)) setRaceInput({ target: n });
                  }}
                  className="codec-input w-20 px-2 py-1 text-xs"
                />
              </div>
            )}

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
                  onClick={() => applyRacePreset(key)}
                  className="codec-btn px-2 py-1 text-[9px]"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-codec-green/80">
            <span className="codec-label">GRAPH EDGES (opt):</span>
            <input
              type="text"
              value={raceInput.customEdges ?? ''}
              onChange={(e) => setRaceInput({ customEdges: e.target.value })}
              placeholder="A-B:4,A-C:2,B-C:1,C-D:5"
              className="codec-input w-64 px-2 py-1 text-xs"
            />
          </div>
        )}
      </div>

      {/* Live Winner / Summary Banner */}
      {winner && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-codec-green/60 bg-codec-green/12 px-3 py-2 text-xs">
          <div className="flex items-center gap-2 font-bold text-codec-green">
            <Trophy size={15} className="text-codec-amber" />
            {winner === 'TIE'
              ? `TIE! Both finished in ${totalA} steps.`
              : `WINNER: ${winner === 'A' ? metaA.name : metaB.name} finished first in ${
                  winner === 'A' ? totalA : totalB
                } steps (${Math.abs(totalA - totalB)} steps faster)!`}
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-codec-bright">
            <span>
              {metaA.name}: <b>{raceFramesA[totalA - 1].metrics.comparisons}</b> cmp ·{' '}
              <b>{raceFramesA[totalA - 1].metrics.writes}</b> ops · <b>{metaA.complexity.average}</b>
            </span>
            <span className="text-codec-green/45">|</span>
            <span>
              {metaB.name}: <b>{raceFramesB[totalB - 1].metrics.comparisons}</b> cmp ·{' '}
              <b>{raceFramesB[totalB - 1].metrics.writes}</b> ops · <b>{metaB.complexity.average}</b>
            </span>
          </div>
        </div>
      )}

      {/* Split 2-Column Stage */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 overflow-y-auto p-2.5 lg:grid-cols-2">
        {[
          { lane: 'A' as const, meta: metaA, frame: frameA, idx: idxA, total: totalA, pct: pctA, done: doneA },
          { lane: 'B' as const, meta: metaB, frame: frameB, idx: idxB, total: totalB, pct: pctB, done: doneB },
        ].map((item) => {
          const isWinner = winner === item.lane;
          return (
            <div
              key={item.lane}
              className={`flex min-h-[300px] flex-col border transition-all ${
                isWinner
                  ? 'border-codec-green bg-codec-green/5 shadow-[0_0_20px_var(--glow-ambient)]'
                  : 'border-codec-line bg-codec-void/50'
              }`}
            >
              {/* Lane Header + Telemetry */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-codec-dimline bg-codec-panel2/80 px-3 py-1.5">
                <div className="flex items-center gap-2">
                  <span className="border border-codec-line px-1.5 py-0.5 text-[10px] font-bold text-codec-amber">
                    LANE {item.lane}
                  </span>
                  <span className="text-xs font-bold text-codec-bright">{item.meta.name}</span>
                  {isWinner && (
                    <span className="border border-codec-green bg-codec-green px-1.5 py-0.5 text-[9px] font-bold text-codec-black">
                      WINNER
                    </span>
                  )}
                  {winner === 'TIE' && (
                    <span className="border border-codec-amber bg-codec-amber px-1.5 py-0.5 text-[9px] font-bold text-black">
                      TIE
                    </span>
                  )}
                </div>

                <span className="text-[10px] tabular-nums text-codec-green/75">
                  {item.meta.complexity.average} · {item.pct}%
                </span>
              </div>

              {/* Progress Bar + Live Counters */}
              <div className="grid grid-cols-3 gap-2 border-b border-codec-dimline bg-codec-void/60 px-3 py-1.5 text-[10px]">
                <span>
                  STEPS: <b className="text-codec-bright tabular-nums">{item.idx + 1}/{item.total}</b>
                </span>
                <span>
                  CMP: <b className="text-codec-blue tabular-nums">{item.frame.metrics.comparisons}</b>
                </span>
                <span>
                  WRITES: <b className="text-codec-amber tabular-nums">{item.frame.metrics.writes}</b>
                </span>
              </div>
              <div className="h-1 w-full bg-codec-void">
                <div
                  className={`h-full transition-all duration-200 ${isWinner || item.done ? 'bg-codec-green' : 'bg-codec-blue'}`}
                  style={{ width: `${item.pct}%` }}
                />
              </div>

              {/* Visualizer */}
              <div className="min-h-[210px] flex-1 overflow-hidden">
                {renderLaneVisual(item.frame, raceCategory === 'searching')}
              </div>

              {/* Step Narration */}
              <div className="border-t border-codec-dimline bg-codec-panel2/60 px-3 py-1.5 text-[11px] text-codec-green/85 truncate">
                {item.frame.narration}
              </div>
            </div>
          );
        })}
      </div>

      {/* Shared Controls Bar */}
      <div className="flex flex-col gap-2 border-t border-codec-dimline bg-codec-panel2/90 px-3 py-2.5">
        <div className="flex items-center gap-3">
          <span className="text-[10px] tabular-nums text-codec-green/75">
            RACE STEP {raceStep + 1}/{maxSteps}
          </span>
          <input
            type="range"
            min={0}
            max={Math.max(0, maxSteps - 1)}
            value={raceStep}
            onChange={(e) => setRaceStep(Number(e.target.value))}
            aria-label="Race step scrubber"
            className="h-1.5 flex-1 cursor-pointer accent-codec-green"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button type="button" onClick={resetRace} className="codec-btn flex items-center gap-1 px-2 py-1.5 text-[10px]" title="Reset (R)">
              <RotateCcw size={13} />
              <kbd className="hidden sm:inline opacity-60 text-[9px]">R</kbd>
            </button>
            <button type="button" onClick={raceStepBackward} disabled={raceStep <= 0} className="codec-btn p-1.5" title="Step Back (←)">
              <SkipBack size={14} />
            </button>
            <button type="button" onClick={toggleRacePlay} className="codec-btn codec-btn-solid flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-bold">
              {racePlaying ? <Pause size={14} /> : <Play size={14} />}
              {racePlaying ? 'Pause' : 'Race!'}
              <kbd className="hidden sm:inline rounded border border-current/30 px-1 text-[9px]">SPACE</kbd>
            </button>
            <button type="button" onClick={raceStepForward} disabled={raceStep >= maxSteps - 1} className="codec-btn p-1.5" title="Step Forward (→)">
              <SkipForward size={14} />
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
    </TacticalPanel>
  );
}
