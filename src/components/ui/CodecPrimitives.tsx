import { useEffect } from 'react';
import type { ReactNode } from 'react';

export function TacticalPanel({
  title,
  meta,
  rightSlot,
  children,
  className = '',
  bodyClassName = 'p-3',
  deep = false,
}: {
  title?: string;
  meta?: string;
  rightSlot?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  deep?: boolean;
}) {
  return (
    <section className={`${deep ? 'codec-panel-deep' : 'codec-panel'} codec-corner flex flex-col ${className}`}>
      {(title || meta || rightSlot) && (
        <header className="flex shrink-0 items-center justify-between gap-2 border-b border-codec-dimline px-3 py-1.5">
          <div className="flex min-w-0 items-center gap-2">
            {title && <span className="codec-label !text-codec-green">▚ {title}</span>}
            {meta && <span className="truncate text-[10px] tracking-[0.16em] text-codec-green/50">{meta}</span>}
          </div>
          {rightSlot}
        </header>
      )}
      <div className={`min-h-0 flex-1 ${bodyClassName}`}>{children}</div>
    </section>
  );
}

export function CodecModal({
  open,
  title,
  onClose,
  children,
  maxWidth = 'max-w-3xl',
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  maxWidth?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`codec-panel codec-corner w-full ${maxWidth} animate-bootin`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b border-codec-line px-3 py-2">
          <span className="codec-label !text-codec-green">▚ {title}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="codec-btn px-2 py-0.5 text-xs"
          >
            ✕
          </button>
        </header>
        <div className="max-h-[78vh] overflow-y-auto p-4">{children}</div>
      </div>
    </div>
  );
}

export function SemanticLegend() {
  const items = [
    { label: 'Active / Compare', cls: 'bg-codec-blue border-codec-blue' },
    { label: 'Pivot / Target', cls: 'bg-codec-amber border-codec-amber' },
    { label: 'Swap / Reject', cls: 'bg-codec-red border-codec-red' },
    { label: 'Sorted / Done', cls: 'bg-codec-green border-codec-green' },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] tracking-[0.12em] text-codec-green/80">
      {items.map((it) => (
        <span key={it.label} className="inline-flex items-center gap-1.5">
          <span className={`inline-block h-2.5 w-2.5 border ${it.cls}`} />
          {it.label}
        </span>
      ))}
    </div>
  );
}
