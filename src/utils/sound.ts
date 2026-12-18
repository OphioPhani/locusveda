// Subtle Web Audio synthesizer for UI & algorithm step feedback (zero external audio files)
let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', gain = 0.04) {
  try {
    const ctx = getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    g.gain.setValueAtTime(gain, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio errors in headless or blocked autoplay environments
  }
}

export function playTick(enabled: boolean) {
  if (!enabled) return;
  playTone(620, 0.045, 'triangle', 0.025);
}

export function playSwap(enabled: boolean) {
  if (!enabled) return;
  playTone(340, 0.06, 'square', 0.02);
  setTimeout(() => playTone(480, 0.07, 'triangle', 0.025), 35);
}

export function playSuccess(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.08, 'sine', 0.035);
  setTimeout(() => playTone(659.25, 0.1, 'sine', 0.035), 70);
  setTimeout(() => playTone(783.99, 0.14, 'sine', 0.035), 140);
}

export function playError(enabled: boolean) {
  if (!enabled) return;
  playTone(210, 0.12, 'sawtooth', 0.03);
}
