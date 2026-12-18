import { useEffect, useRef } from 'react';
import { useLocusStore } from '../../store/useLocusStore';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  kind: 'spark' | 'ember' | 'wisp';
}

export function DoomParticlesCanvas() {
  const fxEnabled = useLocusStore((s) => s.fxEnabled);
  const theme = useLocusStore((s) => s.theme);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!fxEnabled) return;
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const count = 42;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(0.15 + Math.random() * 0.42),
      size: i % 7 === 0 ? 3.2 : 1.2 + Math.random() * 1.8,
      alpha: 0.14 + Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
      kind: i % 7 === 0 ? 'wisp' : i % 3 === 0 ? 'ember' : 'spark',
    }));

    const baseRgb = theme === 'dark' ? '51, 255, 119' : '5, 150, 105';
    const accentRgb = theme === 'dark' ? '182, 255, 204' : '13, 148, 136';
    const alphaScale = theme === 'dark' ? 1 : 0.42;

    let tick = 0;
    const render = () => {
      tick += 0.018;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx + Math.sin(tick + p.phase) * 0.14;
        p.y += p.vy;

        if (p.y < -12) {
          p.y = h + 12;
          p.x = Math.random() * w;
        }
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;

        const pulse = 0.72 + 0.28 * Math.sin(tick * 2 + p.phase);
        const a = p.alpha * pulse * alphaScale;

        if (p.kind === 'wisp') {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 5);
          grad.addColorStop(0, `rgba(${baseRgb}, ${a * 0.75})`);
          grad.addColorStop(1, `rgba(${baseRgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 5, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'ember') {
          ctx.fillStyle = `rgba(${accentRgb}, ${a})`;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        } else {
          ctx.fillStyle = `rgba(${baseRgb}, ${a})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [fxEnabled, theme]);

  if (!fxEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
      aria-hidden="true"
    />
  );
}
