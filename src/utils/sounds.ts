let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType,
  peakGain: number,
  endFreq?: number
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peakGain, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Play a bright ascending chime when an answer is correct. */
export function playCorrectSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    playTone(ctx, 523.25, 0, 0.11, 'triangle', 0.14); // C5
    playTone(ctx, 659.25, 0.06, 0.12, 'triangle', 0.15); // E5
    playTone(ctx, 783.99, 0.12, 0.18, 'sine', 0.16); // G5
  } catch {
    // Ignore audio errors on restricted devices
  }
}

/** Play a gentle low descending tone when an answer is wrong. */
export function playWrongSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    playTone(ctx, 210, 0, 0.14, 'triangle', 0.14, 175);
    playTone(ctx, 165, 0.11, 0.18, 'sawtooth', 0.08, 125);
  } catch {
    // Ignore audio errors on restricted devices
  }
}

/** Play a celebratory fanfare arpeggio when a deck is completed. */
export function playCompleteSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      playTone(ctx, freq, i * 0.085, 0.24, 'triangle', 0.15);
    });
    // Warm final chord shimmer
    playTone(ctx, 783.99, 0.34, 0.42, 'sine', 0.1);
    playTone(ctx, 1046.5, 0.34, 0.45, 'sine', 0.12);
  } catch {
    // Ignore audio errors on restricted devices
  }
}
