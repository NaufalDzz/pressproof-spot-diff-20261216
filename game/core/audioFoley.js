export function createAudioFoley() {
  let ctx = null;
  let muted = false;

  function playTone(freq, dur, type, peak, delay = 0) {
    if (muted || typeof window === 'undefined') return;
    if (!ctx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (Ctor) {
        try {
          ctx = new Ctor();
        } catch {
          ctx = null;
        }
      }
    }
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  return {
    isMuted: () => muted,
    toggleMute: () => {
      muted = !muted;
      return muted;
    },
    playFound(streak) {
      const base = 520 + Math.min(streak, 6) * 58;
      playTone(base, 0.22, 'triangle', 0.14, 0);
      playTone(base * 1.25, 0.28, 'sine', 0.12, 0.06);
      playTone(base * 1.5, 0.34, 'sine', 0.09, 0.12);
    },
    playWrong() {
      playTone(175, 0.11, 'sawtooth', 0.1, 0);
      playTone(124, 0.16, 'triangle', 0.12, 0.06);
    },
    playRatchet() {
      playTone(340, 0.04, 'square', 0.035, 0);
      playTone(260, 0.05, 'triangle', 0.04, 0.02);
    },
    playFirefly() {
      playTone(740, 0.18, 'sine', 0.09, 0);
      playTone(988, 0.22, 'sine', 0.08, 0.07);
      playTone(1318, 0.3, 'triangle', 0.07, 0.14);
    },
    playStamp() {
      playTone(135, 0.18, 'triangle', 0.16, 0);
      playTone(540, 0.26, 'sine', 0.11, 0.08);
      playTone(810, 0.36, 'triangle', 0.1, 0.16);
    },
  };
}
