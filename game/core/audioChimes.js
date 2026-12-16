// Procedural WebAudio printshop foley: wax seal stamp, brass ratchet, ink roller hum, verdict fanfare.

let audioCtx = null;
let muted = false;

function tone(freq, dur, type = 'triangle', peak = 0.11, delay = 0) {
  if (muted) return;
  const Ctor = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
  if (!audioCtx && Ctor) audioCtx = new Ctor();
  if (!audioCtx) return;
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  const now = audioCtx.currentTime + delay;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + 0.014);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

export const isAudioMuted = () => muted;
export const toggleAudioMute = () => (muted = !muted);

export function playSealChime(streak = 1) {
  const r = 392 * 1.06 ** Math.min(6, streak - 1);
  tone(r, 0.16);
  tone(r * 1.25, 0.22, 'sine', 0.09, 0.055);
}

export function playWrongSmudgeSound() {
  tone(148, 0.18, 'sawtooth', 0.08);
  tone(118, 0.22, 'triangle', 0.09, 0.06);
}

export function playLanternChime() {
  tone(587.3, 0.22, 'sine', 0.07);
  tone(880, 0.34, 'sine', 0.06, 0.09);
}

export function playRollerDrySound() {
  tone(210, 0.14, 'sawtooth', 0.06);
  tone(155, 0.24, 'sine', 0.07, 0.08);
}

export const playPlateSealedFanfare = () => [392, 493.9, 587.3, 784].forEach((n, i) => tone(n, 0.32, 'triangle', 0.1, i * 0.085));
