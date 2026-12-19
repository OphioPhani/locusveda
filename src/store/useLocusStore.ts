import { create } from 'zustand';
import {
  AlgorithmInput,
  CodeLanguage,
  MistakeRecord,
  StepFrame,
} from '../types/algorithm';
import { generateFrames, getAlgoMeta } from '../algorithms/registry';
import { generatePresetArray } from '../algorithms/helpers';
import { parseUrlState, syncUrlSilent } from '../utils/urlSync';
import { playError, playSuccess, playSwap, playTick } from '../utils/sound';
import { buildRaceFrames, RACE_CATEGORIES, RaceCategory } from '../utils/raceConfig';

const STORAGE_KEY = 'locusveda_v1';

interface PersistedPrefs {
  masteredIds: string[];
  quizScores: Record<string, number>;
  recentArrays: number[][];
  codeLanguage: CodeLanguage;
  theme: 'dark' | 'light';
  speed: number;
  soundEnabled: boolean;
  viewMode: '2d' | '3d';
  fxEnabled: boolean;
}

const DEFAULT_PREFS: PersistedPrefs = {
  masteredIds: [],
  quizScores: {},
  recentArrays: [],
  codeLanguage: 'pseudocode',
  theme: 'dark',
  speed: 1,
  soundEnabled: false,
  viewMode: '2d',
  fxEnabled: true,
};

function loadPrefs(): PersistedPrefs {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PREFS, ...parsed };
  } catch {
    return DEFAULT_PREFS;
  }
}

function savePrefs(prefs: PersistedPrefs) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

export interface LocusState extends PersistedPrefs {
  algoId: string;
  input: AlgorithmInput;
  frames: StepFrame[];
  frameIndex: number;
  isPlaying: boolean;
  appMode: 'visualize' | 'test' | 'race';
  mobileTab: 'catalog' | 'canvas' | 'learn';

  // Overlays & Shortcuts
  doomWalkthroughOpen: boolean;
  shortcutsModalOpen: boolean;
  searchFocusTick: number;

  // Master Theorem params (synced across 2D & 3D)
  masterA: number;
  masterB: number;
  masterK: number;

  // Race Mode
  raceCategory: RaceCategory;
  raceAlgoA: string;
  raceAlgoB: string;
  raceInput: AlgorithmInput;
  raceFramesA: StepFrame[];
  raceFramesB: StepFrame[];
  raceStep: number;
  racePlaying: boolean;

  // Test Yourself Mode
  testSubMode: 'guided' | 'exam';
  useCustomValues: boolean;
  testHistory: number[];
  mistakes: MistakeRecord[];
  hintShown: boolean;
  testFeedback: { tone: 'ok' | 'bad' | 'info'; message: string } | null;
  selectedFirstIndex: number | null;
  testCompleted: boolean;
  totalChecks: number;
  correctChecks: number;

  // Actions
  selectAlgo: (algoId: string) => void;
  setInput: (partial: Partial<AlgorithmInput>, recordRecent?: boolean) => void;
  applyPreset: (preset: 'random' | 'nearly-sorted' | 'reversed' | 'few-unique') => void;
  sortCurrentInput: () => void;
  setFrameIndex: (idx: number) => void;
  stepForward: () => void;
  stepBackward: () => void;
  resetPlayback: () => void;
  togglePlay: () => void;
  setPlaying: (playing: boolean) => void;
  setSpeed: (speed: number) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
  toggleSound: () => void;
  setCodeLanguage: (lang: CodeLanguage) => void;
  setViewMode: (mode: '2d' | '3d') => void;
  setAppMode: (mode: 'visualize' | 'test' | 'race') => void;
  setMobileTab: (tab: 'catalog' | 'canvas' | 'learn') => void;
  toggleFx: () => void;
  setDoomWalkthroughOpen: (open: boolean) => void;
  toggleDoomWalkthrough: () => void;
  setShortcutsModalOpen: (open: boolean) => void;
  toggleShortcutsModal: () => void;
  focusCatalogSearch: () => void;
  setMasterParams: (partial: Partial<{ masterA: number; masterB: number; masterK: number }>) => void;

  // Race mode actions
  setRaceCategory: (cat: RaceCategory) => void;
  setRaceAlgos: (algoA: string, algoB: string) => void;
  setRaceInput: (partial: Partial<AlgorithmInput>) => void;
  applyRacePreset: (preset: 'random' | 'nearly-sorted' | 'reversed' | 'few-unique') => void;
  setRaceStep: (step: number) => void;
  raceStepForward: () => void;
  raceStepBackward: () => void;
  resetRace: () => void;
  toggleRacePlay: () => void;

  // Test mode actions
  setTestSubMode: (m: 'guided' | 'exam') => void;
  toggleUseCustomValues: (useCustom: boolean) => void;
  showHint: () => void;
  undoTestMove: () => void;
  resetTestSession: () => void;
  handleTestElementClick: (id: number | string) => void;
  confirmTestStep: () => void;
  recordQuizResult: (algoId: string, scorePct: number) => void;
  resetProgress: () => void;
}

const initialPrefs = loadPrefs();
const urlInit = parseUrlState();
const startAlgo = getAlgoMeta(urlInit.algoId ?? 'quick-sort');
const startInput: AlgorithmInput = {
  ...startAlgo.defaultInput,
  ...(urlInit.data ? { array: urlInit.data } : {}),
  ...(urlInit.target !== undefined ? { target: urlInit.target } : {}),
  ...(urlInit.text ? { text: urlInit.text } : {}),
  ...(urlInit.pattern ? { pattern: urlInit.pattern } : {}),
};
const startFrames = generateFrames(startAlgo.id, startInput);

function extractPrefs(s: LocusState): PersistedPrefs {
  return {
    masteredIds: s.masteredIds,
    quizScores: s.quizScores,
    recentArrays: s.recentArrays,
    codeLanguage: s.codeLanguage,
    theme: s.theme,
    speed: s.speed,
    soundEnabled: s.soundEnabled,
    viewMode: s.viewMode,
    fxEnabled: s.fxEnabled,
  };
}

const initialRaceCat = RACE_CATEGORIES[0];
const initialRaceFrames = buildRaceFrames(
  initialRaceCat.defaultA,
  initialRaceCat.defaultB,
  initialRaceCat.defaultInput
);

function findNextInteractiveFrame(frames: StepFrame[], fromIdx: number): number {
  for (let i = fromIdx; i < frames.length; i++) {
    if (frames[i].expectedAction) return i;
  }
  return frames.length - 1;
}

export const useLocusStore = create<LocusState>((set, get) => ({
  ...initialPrefs,
  algoId: startAlgo.id,
  input: startInput,
  frames: startFrames,
  frameIndex: 0,
  isPlaying: false,
  appMode: 'visualize',
  mobileTab: 'canvas',
  doomWalkthroughOpen: false,
  shortcutsModalOpen: false,
  searchFocusTick: 0,
  masterA: 2,
  masterB: 2,
  masterK: 1,

  raceCategory: initialRaceCat.id,
  raceAlgoA: initialRaceCat.defaultA,
  raceAlgoB: initialRaceCat.defaultB,
  raceInput: initialRaceCat.defaultInput,
  raceFramesA: initialRaceFrames.framesA,
  raceFramesB: initialRaceFrames.framesB,
  raceStep: 0,
  racePlaying: false,

  testSubMode: 'guided',
  useCustomValues: true,
  testHistory: [],
  mistakes: [],
  hintShown: false,
  testFeedback: null,
  selectedFirstIndex: null,
  testCompleted: false,
  totalChecks: 0,
  correctChecks: 0,

  selectAlgo: (algoId) => {
    const meta = getAlgoMeta(algoId);
    const nextInput = { ...meta.defaultInput };
    const frames = generateFrames(meta.id, nextInput);
    syncUrlSilent(meta.id, nextInput);
    set({
      algoId: meta.id,
      input: nextInput,
      frames,
      frameIndex: 0,
      isPlaying: false,
      mobileTab: 'canvas',
      testHistory: [],
      mistakes: [],
      hintShown: false,
      testFeedback: null,
      selectedFirstIndex: null,
      testCompleted: false,
      totalChecks: 0,
      correctChecks: 0,
    });
  },

  setInput: (partial, recordRecent = false) => {
    const state = get();
    const nextInput = { ...state.input, ...partial };
    const frames = generateFrames(state.algoId, nextInput);
    syncUrlSilent(state.algoId, nextInput);
    let recentArrays = state.recentArrays;
    if (recordRecent && partial.array && partial.array.length > 0) {
      const key = partial.array.join(',');
      recentArrays = [
        partial.array,
        ...state.recentArrays.filter((a) => a.join(',') !== key),
      ].slice(0, 5);
    }
    set((s) => {
      const next = {
        ...s,
        input: nextInput,
        frames,
        frameIndex: 0,
        isPlaying: false,
        recentArrays,
        testHistory: [],
        mistakes: [],
        hintShown: false,
        testFeedback: null,
        selectedFirstIndex: null,
        testCompleted: false,
        totalChecks: 0,
        correctChecks: 0,
      };
      savePrefs(extractPrefs(next));
      return next;
    });
  },

  applyPreset: (preset) => {
    const state = get();
    const meta = getAlgoMeta(state.algoId);
    const arr = generatePresetArray(preset, 8, meta.requiresSorted);
    state.setInput({ array: arr }, true);
  },

  sortCurrentInput: () => {
    const state = get();
    const sorted = [...state.input.array].sort((a, b) => a - b);
    state.setInput({ array: sorted });
  },

  setFrameIndex: (idx) => {
    const { frames } = get();
    const clamped = Math.max(0, Math.min(frames.length - 1, idx));
    set({ frameIndex: clamped });
  },

  stepForward: () => {
    const { frameIndex, frames, soundEnabled } = get();
    if (frameIndex < frames.length - 1) {
      const nextIdx = frameIndex + 1;
      const nextFrame = frames[nextIdx];
      if (nextFrame.swapOrRejectIndices.length > 0) playSwap(soundEnabled);
      else playTick(soundEnabled);
      set({ frameIndex: nextIdx });
    } else {
      set({ isPlaying: false });
    }
  },

  stepBackward: () => {
    const { frameIndex, soundEnabled } = get();
    if (frameIndex > 0) {
      playTick(soundEnabled);
      set({ frameIndex: frameIndex - 1, isPlaying: false });
    }
  },

  resetPlayback: () => set({ frameIndex: 0, isPlaying: false }),

  togglePlay: () => {
    const { isPlaying, frameIndex, frames } = get();
    if (!isPlaying && frameIndex >= frames.length - 1) {
      set({ frameIndex: 0, isPlaying: true });
    } else {
      set({ isPlaying: !isPlaying });
    }
  },

  setPlaying: (playing) => set({ isPlaying: playing }),

  setSpeed: (speed) =>
    set((s) => {
      const next = { ...s, speed };
      savePrefs(extractPrefs(next));
      return next;
    }),

  setTheme: (theme) =>
    set((s) => {
      const next = { ...s, theme };
      savePrefs(extractPrefs(next));
      return next;
    }),

  toggleTheme: () =>
    set((s) => {
      const theme: 'dark' | 'light' = s.theme === 'dark' ? 'light' : 'dark';
      const next = { ...s, theme };
      savePrefs(extractPrefs(next));
      return next;
    }),

  toggleSound: () =>
    set((s) => {
      const next = { ...s, soundEnabled: !s.soundEnabled };
      savePrefs(extractPrefs(next));
      return next;
    }),

  setCodeLanguage: (codeLanguage) =>
    set((s) => {
      const next = { ...s, codeLanguage };
      savePrefs(extractPrefs(next));
      return next;
    }),

  setViewMode: (viewMode) =>
    set((s) => {
      const next = { ...s, viewMode };
      savePrefs(extractPrefs(next));
      return next;
    }),

  setAppMode: (appMode) => {
    const state = get();
    if (appMode === 'test') {
      const firstInteractive = findNextInteractiveFrame(state.frames, 0);
      set({
        appMode: 'test',
        isPlaying: false,
        racePlaying: false,
        doomWalkthroughOpen: false,
        frameIndex: firstInteractive,
        testHistory: [],
        mistakes: [],
        hintShown: false,
        testFeedback: null,
        selectedFirstIndex: null,
        testCompleted: firstInteractive >= state.frames.length - 1 && !state.frames[firstInteractive]?.expectedAction,
        totalChecks: 0,
        correctChecks: 0,
      });
    } else if (appMode === 'race') {
      set({
        appMode: 'race',
        isPlaying: false,
        doomWalkthroughOpen: false,
        selectedFirstIndex: null,
      });
    } else {
      set({
        appMode: 'visualize',
        isPlaying: false,
        racePlaying: false,
        selectedFirstIndex: null,
      });
    }
  },

  setMobileTab: (mobileTab) => set({ mobileTab }),

  toggleFx: () =>
    set((s) => {
      const next = { ...s, fxEnabled: !s.fxEnabled };
      savePrefs(extractPrefs(next));
      return next;
    }),

  setDoomWalkthroughOpen: (open) =>
    set((s) => ({
      doomWalkthroughOpen: open,
      isPlaying: false,
      racePlaying: false,
      appMode: open && s.appMode !== 'visualize' ? 'visualize' : s.appMode,
    })),

  toggleDoomWalkthrough: () => {
    const { doomWalkthroughOpen, setDoomWalkthroughOpen } = get();
    setDoomWalkthroughOpen(!doomWalkthroughOpen);
  },

  setShortcutsModalOpen: (open) => set({ shortcutsModalOpen: open }),
  toggleShortcutsModal: () => set((s) => ({ shortcutsModalOpen: !s.shortcutsModalOpen })),
  focusCatalogSearch: () => set((s) => ({ searchFocusTick: s.searchFocusTick + 1, mobileTab: 'catalog' })),
  setMasterParams: (partial) => set((s) => ({ ...s, ...partial })),

  setRaceCategory: (cat) => {
    const cfg = RACE_CATEGORIES.find((c) => c.id === cat) ?? RACE_CATEGORIES[0];
    const built = buildRaceFrames(cfg.defaultA, cfg.defaultB, cfg.defaultInput);
    set({
      raceCategory: cfg.id,
      raceAlgoA: cfg.defaultA,
      raceAlgoB: cfg.defaultB,
      raceInput: cfg.defaultInput,
      raceFramesA: built.framesA,
      raceFramesB: built.framesB,
      raceStep: 0,
      racePlaying: false,
    });
  },

  setRaceAlgos: (raceAlgoA, raceAlgoB) => {
    const { raceInput } = get();
    const built = buildRaceFrames(raceAlgoA, raceAlgoB, raceInput);
    set({
      raceAlgoA,
      raceAlgoB,
      raceFramesA: built.framesA,
      raceFramesB: built.framesB,
      raceStep: 0,
      racePlaying: false,
    });
  },

  setRaceInput: (partial) => {
    const { raceAlgoA, raceAlgoB, raceInput } = get();
    const nextInput = { ...raceInput, ...partial };
    const built = buildRaceFrames(raceAlgoA, raceAlgoB, nextInput);
    set({
      raceInput: nextInput,
      raceFramesA: built.framesA,
      raceFramesB: built.framesB,
      raceStep: 0,
      racePlaying: false,
    });
  },

  applyRacePreset: (preset) => {
    const { raceCategory, setRaceInput } = get();
    const arr = generatePresetArray(preset, 8, false);
    const target = raceCategory === 'searching' ? arr[Math.floor(arr.length / 2)] : get().raceInput.target;
    setRaceInput({ array: arr, target });
  },

  setRaceStep: (step) => {
    const { raceFramesA, raceFramesB } = get();
    const maxStep = Math.max(raceFramesA.length, raceFramesB.length) - 1;
    set({ raceStep: Math.max(0, Math.min(maxStep, step)) });
  },

  raceStepForward: () => {
    const { raceStep, raceFramesA, raceFramesB, soundEnabled } = get();
    const maxStep = Math.max(raceFramesA.length, raceFramesB.length) - 1;
    if (raceStep < maxStep) {
      playTick(soundEnabled);
      set({ raceStep: raceStep + 1 });
    } else {
      set({ racePlaying: false });
    }
  },

  raceStepBackward: () => {
    const { raceStep, soundEnabled } = get();
    if (raceStep > 0) {
      playTick(soundEnabled);
      set({ raceStep: raceStep - 1, racePlaying: false });
    }
  },

  resetRace: () => set({ raceStep: 0, racePlaying: false }),

  toggleRacePlay: () => {
    const { racePlaying, raceStep, raceFramesA, raceFramesB } = get();
    const maxStep = Math.max(raceFramesA.length, raceFramesB.length) - 1;
    if (!racePlaying && raceStep >= maxStep) {
      set({ raceStep: 0, racePlaying: true });
    } else {
      set({ racePlaying: !racePlaying });
    }
  },

  setTestSubMode: (testSubMode) => set({ testSubMode }),

  toggleUseCustomValues: (useCustom) => {
    const state = get();
    const meta = getAlgoMeta(state.algoId);
    if (!useCustom) {
      const arr = generatePresetArray('random', 7, meta.requiresSorted);
      const nextInput = { ...state.input, array: arr, target: arr[Math.floor(arr.length / 2)] };
      const frames = generateFrames(state.algoId, nextInput);
      const firstInteractive = findNextInteractiveFrame(frames, 0);
      set({
        useCustomValues: false,
        input: nextInput,
        frames,
        frameIndex: firstInteractive,
        testHistory: [],
        mistakes: [],
        hintShown: false,
        testFeedback: null,
        selectedFirstIndex: null,
        testCompleted: false,
        totalChecks: 0,
        correctChecks: 0,
      });
    } else {
      set({ useCustomValues: true });
    }
  },

  showHint: () => set({ hintShown: true }),

  undoTestMove: () => {
    const { testHistory } = get();
    if (testHistory.length === 0) return;
    const prev = testHistory[testHistory.length - 1];
    set({
      frameIndex: prev,
      testHistory: testHistory.slice(0, -1),
      selectedFirstIndex: null,
      testFeedback: { tone: 'info', message: 'Reverted to previous checkpoint.' },
      testCompleted: false,
    });
  },

  resetTestSession: () => {
    const { frames } = get();
    const first = findNextInteractiveFrame(frames, 0);
    set({
      frameIndex: first,
      testHistory: [],
      mistakes: [],
      hintShown: false,
      testFeedback: null,
      selectedFirstIndex: null,
      testCompleted: false,
      totalChecks: 0,
      correctChecks: 0,
    });
  },

  handleTestElementClick: (id) => {
    const state = get();
    if (state.appMode !== 'test' || state.testCompleted) return;
    const frame = state.frames[state.frameIndex];
    const expected = frame?.expectedAction;
    if (!expected) {
      state.confirmTestStep();
      return;
    }

    if (expected.type === 'swap') {
      const idx = Number(id);
      if (state.selectedFirstIndex === null) {
        set({ selectedFirstIndex: idx, testFeedback: { tone: 'info', message: `Selected index ${idx}. Now click the second index to swap.` } });
        return;
      }
      if (state.selectedFirstIndex === idx) {
        set({ selectedFirstIndex: null, testFeedback: null });
        return;
      }
      const pair = [state.selectedFirstIndex, idx].sort((a, b) => a - b);
      const expPair = expected.targets.map(Number).sort((a, b) => a - b);
      const isCorrect = pair[0] === expPair[0] && pair[1] === expPair[1];

      const nextIdx = findNextInteractiveFrame(state.frames, state.frameIndex + 1);
      const done = nextIdx >= state.frames.length - 1 && !state.frames[nextIdx]?.expectedAction;

      if (isCorrect) {
        playSuccess(state.soundEnabled);
        set({
          selectedFirstIndex: null,
          testHistory: [...state.testHistory, state.frameIndex],
          frameIndex: nextIdx,
          hintShown: false,
          totalChecks: state.totalChecks + 1,
          correctChecks: state.correctChecks + 1,
          testCompleted: done,
          testFeedback: state.testSubMode === 'guided' ? { tone: 'ok', message: `Correct swap (${pair[0]} ↔ ${pair[1]})!` } : null,
        });
      } else {
        playError(state.soundEnabled);
        const mistake: MistakeRecord = {
          stepIndex: state.frameIndex,
          prompt: expected.prompt,
          userMove: `Swapped [${pair[0]}, ${pair[1]}]`,
          expectedMove: `Swap [${expPair[0]}, ${expPair[1]}]`,
        };
        if (state.testSubMode === 'guided') {
          set({
            selectedFirstIndex: null,
            mistakes: [...state.mistakes, mistake],
            totalChecks: state.totalChecks + 1,
            testFeedback: { tone: 'bad', message: `Not quite — ${expected.hint}` },
          });
        } else {
          set({
            selectedFirstIndex: null,
            testHistory: [...state.testHistory, state.frameIndex],
            frameIndex: nextIdx,
            mistakes: [...state.mistakes, mistake],
            totalChecks: state.totalChecks + 1,
            testCompleted: done,
          });
        }
      }
      return;
    }

    // pick-index, pick-node, pick-bucket, pick-cell
    const isCorrect = expected.targets.some((t) => String(t) === String(id));
    const nextIdx = findNextInteractiveFrame(state.frames, state.frameIndex + 1);
    const done = nextIdx >= state.frames.length - 1 && !state.frames[nextIdx]?.expectedAction;

    if (isCorrect) {
      playSuccess(state.soundEnabled);
      set({
        testHistory: [...state.testHistory, state.frameIndex],
        frameIndex: nextIdx,
        hintShown: false,
        totalChecks: state.totalChecks + 1,
        correctChecks: state.correctChecks + 1,
        testCompleted: done,
        testFeedback: state.testSubMode === 'guided' ? { tone: 'ok', message: `Correct selection (${id})!` } : null,
      });
    } else {
      playError(state.soundEnabled);
      const mistake: MistakeRecord = {
        stepIndex: state.frameIndex,
        prompt: expected.prompt,
        userMove: `Picked ${id}`,
        expectedMove: `Expected ${expected.targets.join(' or ')}`,
      };
      if (state.testSubMode === 'guided') {
        set({
          mistakes: [...state.mistakes, mistake],
          totalChecks: state.totalChecks + 1,
          testFeedback: { tone: 'bad', message: `Try again — ${expected.hint}` },
        });
      } else {
        set({
          testHistory: [...state.testHistory, state.frameIndex],
          frameIndex: nextIdx,
          mistakes: [...state.mistakes, mistake],
          totalChecks: state.totalChecks + 1,
          testCompleted: done,
        });
      }
    }
  },

  confirmTestStep: () => {
    const state = get();
    if (state.appMode !== 'test' || state.testCompleted) return;
    const nextIdx = findNextInteractiveFrame(state.frames, state.frameIndex + 1);
    const done = nextIdx >= state.frames.length - 1 && !state.frames[nextIdx]?.expectedAction;
    playTick(state.soundEnabled);
    set({
      testHistory: [...state.testHistory, state.frameIndex],
      frameIndex: nextIdx,
      hintShown: false,
      totalChecks: state.totalChecks + 1,
      correctChecks: state.correctChecks + 1,
      testCompleted: done,
      testFeedback: done ? { tone: 'ok', message: 'Trace complete! Answer the Concept Quiz to lock Mastery.' } : null,
    });
  },

  recordQuizResult: (algoId, scorePct) => {
    set((s) => {
      const prevBest = s.quizScores[algoId] ?? 0;
      const quizScores = { ...s.quizScores, [algoId]: Math.max(prevBest, scorePct) };
      const masteredIds =
        scorePct >= 66 && !s.masteredIds.includes(algoId)
          ? [...s.masteredIds, algoId]
          : s.masteredIds;
      const next = { ...s, quizScores, masteredIds };
      savePrefs(extractPrefs(next));
      return next;
    });
  },

  resetProgress: () => {
    set((s) => {
      const next = { ...s, masteredIds: [], quizScores: {}, recentArrays: [] };
      savePrefs(extractPrefs(next));
      return next;
    });
  },
}));
