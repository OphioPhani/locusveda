import { useEffect } from 'react';
import { BookOpen, LayoutGrid, PlaySquare } from 'lucide-react';
import { useLocusStore } from './store/useLocusStore';
import { TopBar } from './components/layout/TopBar';
import { AlgorithmCatalog } from './components/layout/AlgorithmCatalog';
import { WorkspaceCanvas } from './components/workspace/WorkspaceCanvas';
import { LearningCompanion } from './components/workspace/LearningCompanion';
import { RaceWorkspace } from './components/workspace/RaceWorkspace';
import { DoomWalkthroughOverlay } from './components/doom/DoomWalkthroughOverlay';
import { ShortcutsModal } from './components/ui/ShortcutsModal';
import { DoomParticlesCanvas } from './components/ui/DoomParticlesCanvas';

export function App() {
  const theme = useLocusStore((s) => s.theme);
  const isPlaying = useLocusStore((s) => s.isPlaying);
  const racePlaying = useLocusStore((s) => s.racePlaying);
  const speed = useLocusStore((s) => s.speed);
  const appMode = useLocusStore((s) => s.appMode);
  const mobileTab = useLocusStore((s) => s.mobileTab);
  const doomWalkthroughOpen = useLocusStore((s) => s.doomWalkthroughOpen);
  const shortcutsModalOpen = useLocusStore((s) => s.shortcutsModalOpen);

  const stepForward = useLocusStore((s) => s.stepForward);
  const stepBackward = useLocusStore((s) => s.stepBackward);
  const togglePlay = useLocusStore((s) => s.togglePlay);
  const resetPlayback = useLocusStore((s) => s.resetPlayback);
  const raceStepForward = useLocusStore((s) => s.raceStepForward);
  const raceStepBackward = useLocusStore((s) => s.raceStepBackward);
  const toggleRacePlay = useLocusStore((s) => s.toggleRacePlay);
  const resetRace = useLocusStore((s) => s.resetRace);
  const setAppMode = useLocusStore((s) => s.setAppMode);
  const setMobileTab = useLocusStore((s) => s.setMobileTab);
  const toggleSound = useLocusStore((s) => s.toggleSound);
  const toggleDoomWalkthrough = useLocusStore((s) => s.toggleDoomWalkthrough);
  const setDoomWalkthroughOpen = useLocusStore((s) => s.setDoomWalkthroughOpen);
  const toggleShortcutsModal = useLocusStore((s) => s.toggleShortcutsModal);
  const setShortcutsModalOpen = useLocusStore((s) => s.setShortcutsModalOpen);
  const focusCatalogSearch = useLocusStore((s) => s.focusCatalogSearch);

  // Sync light/dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') root.classList.add('light');
    else root.classList.remove('light');
  }, [theme]);

  // Visualize playback interval loop
  useEffect(() => {
    if (!isPlaying || appMode !== 'visualize') return;
    const intervalMs = Math.max(110, Math.round(680 / speed));
    const id = window.setInterval(() => {
      stepForward();
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isPlaying, speed, appMode, stepForward]);

  // Race playback interval loop
  useEffect(() => {
    if (!racePlaying || appMode !== 'race') return;
    const intervalMs = Math.max(110, Math.round(680 / speed));
    const id = window.setInterval(() => {
      raceStepForward();
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [racePlaying, speed, appMode, raceStepForward]);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        focusCatalogSearch();
        return;
      }

      if (e.key === 'Escape') {
        if (shortcutsModalOpen) setShortcutsModalOpen(false);
        else if (doomWalkthroughOpen) setDoomWalkthroughOpen(false);
        return;
      }

      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }

      if (e.key === '?') {
        e.preventDefault();
        toggleShortcutsModal();
        return;
      }

      const key = e.key.toLowerCase();
      if (key === 'v') {
        e.preventDefault();
        setAppMode('visualize');
        return;
      }
      if (key === 't') {
        e.preventDefault();
        setAppMode('test');
        return;
      }
      if (key === 'c') {
        e.preventDefault();
        setAppMode('race');
        return;
      }
      if (key === 'd') {
        e.preventDefault();
        toggleDoomWalkthrough();
        return;
      }
      if (key === 'm') {
        e.preventDefault();
        toggleSound();
        return;
      }

      if (doomWalkthroughOpen) {
        if (e.code === 'Space' || e.key === 'Enter') {
          e.preventDefault();
          window.dispatchEvent(new CustomEvent('doom-advance'));
        } else if (e.code === 'ArrowRight') {
          e.preventDefault();
          stepForward();
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          stepBackward();
        }
        return;
      }

      if (appMode === 'race') {
        if (e.code === 'Space') {
          e.preventDefault();
          toggleRacePlay();
        } else if (e.code === 'ArrowRight') {
          e.preventDefault();
          raceStepForward();
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          raceStepBackward();
        } else if (key === 'r') {
          e.preventDefault();
          resetRace();
        }
        return;
      }

      if (appMode === 'visualize') {
        if (e.code === 'Space') {
          e.preventDefault();
          togglePlay();
        } else if (e.code === 'ArrowRight') {
          e.preventDefault();
          stepForward();
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          stepBackward();
        } else if (key === 'r') {
          e.preventDefault();
          resetPlayback();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    appMode,
    doomWalkthroughOpen,
    shortcutsModalOpen,
    togglePlay,
    stepForward,
    stepBackward,
    resetPlayback,
    toggleRacePlay,
    raceStepForward,
    raceStepBackward,
    resetRace,
    setAppMode,
    toggleSound,
    toggleDoomWalkthrough,
    setDoomWalkthroughOpen,
    toggleShortcutsModal,
    setShortcutsModalOpen,
    focusCatalogSearch,
  ]);

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-codec-black font-codec text-codec-green">
      <DoomParticlesCanvas />
      <div className="codec-vignette fixed inset-0 z-10" aria-hidden />
      <div className="codec-scanlines fixed inset-0 z-30 opacity-30" aria-hidden />

      <TopBar />

      {/* Mobile Tab Switcher */}
      {appMode !== 'race' && (
        <nav
          className="relative z-20 grid shrink-0 grid-cols-3 border-b border-codec-line bg-codec-panel lg:hidden"
          aria-label="Mobile Zones"
        >
          {(
            [
              ['catalog', 'Catalog', LayoutGrid],
              ['canvas', 'Canvas', PlaySquare],
              ['learn', 'Learn & Code', BookOpen],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMobileTab(id)}
              className={`flex items-center justify-center gap-1.5 py-2 text-[11px] tracking-[0.14em] uppercase ${
                mobileTab === id
                  ? 'border-b-2 border-codec-green bg-codec-green/15 font-bold text-codec-bright'
                  : 'text-codec-green/70'
              }`}
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </nav>
      )}

      {/* Main Workspace */}
      {appMode === 'race' ? (
        <main className="relative z-20 mx-auto flex min-h-0 w-full max-w-[1600px] flex-1 flex-col p-2.5">
          <RaceWorkspace />
        </main>
      ) : (
        <main className="relative z-20 mx-auto grid min-h-0 w-full max-w-[1600px] flex-1 grid-cols-1 gap-2.5 p-2.5 lg:grid-cols-[260px_minmax(0,1fr)_360px] xl:grid-cols-[280px_minmax(0,1fr)_390px]">
          <div className={`${mobileTab === 'catalog' ? 'flex' : 'hidden'} min-h-0 flex-col lg:flex`}>
            <AlgorithmCatalog />
          </div>
          <div className={`${mobileTab === 'canvas' ? 'flex' : 'hidden'} min-h-0 flex-col lg:flex`}>
            <WorkspaceCanvas />
          </div>
          <div className={`${mobileTab === 'learn' ? 'flex' : 'hidden'} min-h-0 flex-col lg:flex`}>
            <LearningCompanion />
          </div>
        </main>
      )}

      <DoomWalkthroughOverlay />
      <ShortcutsModal />
    </div>
  );
}

export default App;
