import { useLocusStore } from '../../store/useLocusStore';
import { CodecModal } from './CodecPrimitives';

const SHORTCUTS: { keys: string[]; desc: string }[] = [
  { keys: ['Space'], desc: 'Play / Pause (or reveal/advance in Doom Walkthrough)' },
  { keys: ['→', '←'], desc: 'Step Forward / Step Backward' },
  { keys: ['R'], desc: 'Reset current visualization or race' },
  { keys: ['V'], desc: 'Switch to Visualize Mode' },
  { keys: ['T'], desc: 'Switch to Test Yourself Mode' },
  { keys: ['C'], desc: 'Switch to Compare / Race Mode' },
  { keys: ['D'], desc: 'Toggle Doctor Doom Walkthrough' },
  { keys: ['M'], desc: 'Mute / Unmute sound effects' },
  { keys: ['Ctrl / ⌘', 'K'], desc: 'Focus sidebar algorithm search' },
  { keys: ['?'], desc: 'Open / close Keyboard Shortcuts' },
  { keys: ['Esc'], desc: 'Close active overlay or modal' },
];

export function ShortcutsModal() {
  const open = useLocusStore((s) => s.shortcutsModalOpen);
  const setOpen = useLocusStore((s) => s.setShortcutsModalOpen);

  return (
    <CodecModal open={open} title="KEYBOARD SHORTCUTS" onClose={() => setOpen(false)} maxWidth="max-w-lg">
      <div className="space-y-1.5 text-xs">
        {SHORTCUTS.map((s) => (
          <div
            key={s.desc}
            className="flex items-center justify-between gap-3 border border-codec-dimline bg-codec-void/65 px-3 py-2"
          >
            <span className="text-codec-bright">{s.desc}</span>
            <div className="flex shrink-0 items-center gap-1">
              {s.keys.map((k) => (
                <kbd
                  key={k}
                  className="border border-codec-green/60 bg-codec-panel2 px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] text-codec-green shadow-[0_1px_0_var(--border-line)]"
                >
                  {k}
                </kbd>
              ))}
            </div>
          </div>
        ))}
      </div>
    </CodecModal>
  );
}
