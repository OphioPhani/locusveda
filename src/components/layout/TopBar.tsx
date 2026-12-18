import { useState } from 'react';
import {
  Check,
  Eye,
  GraduationCap,
  Keyboard,
  Link2,
  Moon,
  Sparkles,
  Sun,
  Swords,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useLocusStore } from '../../store/useLocusStore';
import { getAlgoMeta } from '../../algorithms/registry';
import { buildShareUrl } from '../../utils/urlSync';
import { DoomMaskIcon } from '../ui/DoomMaskIcon';

export function TopBar() {
  const algoId = useLocusStore((s) => s.algoId);
  const input = useLocusStore((s) => s.input);
  const appMode = useLocusStore((s) => s.appMode);
  const theme = useLocusStore((s) => s.theme);
  const soundEnabled = useLocusStore((s) => s.soundEnabled);
  const fxEnabled = useLocusStore((s) => s.fxEnabled);
  const setAppMode = useLocusStore((s) => s.setAppMode);
  const toggleTheme = useLocusStore((s) => s.toggleTheme);
  const toggleSound = useLocusStore((s) => s.toggleSound);
  const toggleFx = useLocusStore((s) => s.toggleFx);
  const toggleShortcutsModal = useLocusStore((s) => s.toggleShortcutsModal);

  const [copied, setCopied] = useState(false);
  const meta = getAlgoMeta(algoId);

  const handleShare = async () => {
    const url = buildShareUrl(meta.id, input, meta.inputKind === 'string-match');
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt('Shareable URL:', url);
    }
  };

  return (
    <header className="relative z-20 shrink-0 border-b border-codec-line bg-codec-panel/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-4">
        {/* Brand + Breadcrumb */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center border border-codec-green/60 bg-codec-green/10 p-1 shadow-[0_0_12px_var(--glow-ambient)]">
              <DoomMaskIcon className="h-6 w-6 text-codec-green" />
            </span>
            <div>
              <span className="block text-sm sm:text-[15px] font-bold tracking-[0.22em] text-codec-bright phosphor">
                LOCUS<span className="text-codec-green/55"> // </span>VEDA
              </span>
              <span className="hidden sm:block text-[9px] tracking-[0.26em] text-codec-green/55">
                CSE ALGORITHM PLAYGROUND
              </span>
            </div>
          </div>

          <span className="hidden h-6 w-px bg-codec-line xl:block" />

          <div className="hidden min-w-0 items-center gap-1.5 text-[11px] tracking-[0.14em] xl:flex">
            <span className="text-codec-green/60">{meta.category}</span>
            <span className="text-codec-green/40">/</span>
            <span className="text-codec-green/75">{meta.subCategory}</span>
            <span className="text-codec-green/40">/</span>
            <span className="truncate font-bold text-codec-bright">{meta.name}</span>
          </div>
        </div>

        {/* Mode Tabs + Doom Explains + Quick Controls */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <div className="flex border border-codec-line bg-codec-void/70 p-0.5" role="group" aria-label="Workspace Mode">
            <button
              type="button"
              onClick={() => setAppMode('visualize')}
              title="Visualize Mode (V)"
              className={`flex items-center gap-1 px-2 py-1 text-[10px] tracking-[0.14em] uppercase transition-colors ${
                appMode === 'visualize'
                  ? 'bg-codec-green text-codec-black font-bold shadow-[0_0_10px_var(--glow-soft)]'
                  : 'text-codec-green/80 hover:text-codec-bright'
              }`}
            >
              <Eye size={12} />
              Visualize
            </button>
            <button
              type="button"
              onClick={() => setAppMode('test')}
              title="Test Yourself Mode (T)"
              className={`flex items-center gap-1 px-2 py-1 text-[10px] tracking-[0.14em] uppercase transition-colors ${
                appMode === 'test'
                  ? 'bg-codec-amber text-black font-bold'
                  : 'text-codec-green/80 hover:text-codec-bright'
              }`}
            >
              <GraduationCap size={12} />
              Test Yourself
            </button>
            <button
              type="button"
              onClick={() => setAppMode('race')}
              title="Side-by-Side Race Mode (C)"
              className={`flex items-center gap-1 px-2 py-1 text-[10px] tracking-[0.14em] uppercase transition-colors ${
                appMode === 'race'
                  ? 'bg-codec-blue text-black font-bold'
                  : 'text-codec-green/80 hover:text-codec-bright'
              }`}
            >
              <Swords size={12} />
              Race
            </button>
          </div>

          <button
            type="button"
            onClick={toggleFx}
            className={`codec-btn flex items-center gap-1 px-2 py-1.5 text-[10px] ${
              fxEnabled ? 'border-codec-green/75 text-codec-bright' : 'opacity-60'
            }`}
            title={fxEnabled ? 'Disable ambient Doom magic particles' : 'Enable ambient Doom magic particles'}
          >
            <Sparkles size={12} />
            FX
          </button>

          <button
            type="button"
            onClick={toggleShortcutsModal}
            className="codec-btn flex items-center gap-1 px-2 py-1.5 text-[10px]"
            title="Keyboard Shortcuts (?)"
            aria-label="Keyboard Shortcuts"
          >
            <Keyboard size={13} />
            <span className="hidden md:inline">?</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="codec-btn flex items-center gap-1 px-2 py-1.5 text-[10px]"
            title="Copy shareable test-case URL"
          >
            {copied ? <Check size={13} /> : <Link2 size={13} />}
            <span className="hidden md:inline">{copied ? 'Copied!' : 'Share'}</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            className="codec-btn p-1.5"
            title={soundEnabled ? 'Mute sound effects (M)' : 'Enable subtle sound effects (M)'}
            aria-label="Toggle sound effects"
          >
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="codec-btn flex items-center gap-1 px-2 py-1.5 text-[10px]"
            title="Switch Light / Dark theme"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            <span className="hidden lg:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
