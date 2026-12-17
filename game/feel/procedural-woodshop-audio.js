export function createWoodshopAudio() {
  let ctx = null;
  let muted = false;
  let unlocked = false;

  if (typeof window !== 'undefined') {
    const unlock = () => {
      unlocked = true;
    };
    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true, passive: true });
  }

  function ensure() {
    if (muted || !unlocked) return null;
    const Ctor = !ctx && typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (Ctor) ctx = new Ctor();
    if (ctx?.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(f, d, type = 'triangle', peak = 0.14, delay = 0) {
    const a = ensure();
    if (!a) return;
    const t = a.currentTime + delay;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g);
    g.connect(a.destination);
    o.start(t);
    o.stop(t + d + 0.02);
  }

  const seq = (n) => n.forEach((v) => tone(...v));

  return {
    isMuted: () => muted,
    toggleMute: () => (muted = !muted),
    playTurntableClick: () => seq([[175, 0.06, 'triangle', 0.09], [320, 0.04, 'sine', 0.05, 0.015]]),
    playFindChime(s = 1) {
      const b = Math.min(6, s) * 34;
      seq([[523 + b, 0.14, 'triangle', 0.15, 0], [659 + b, 0.16, 'sine', 0.14, 0.07], [784 + b, 0.24, 'triangle', 0.13, 0.14]]);
    },
    playWrongClickThud: () => seq([[155, 0.16, 'sawtooth', 0.1, 0], [112, 0.22, 'triangle', 0.12, 0.06]]),
    playFireflySparkle: () => seq([[880, 0.12, 'sine', 0.09, 0], [1174, 0.15, 'sine', 0.09, 0.08], [1318, 0.2, 'sine', 0.08, 0.15]]),
    playVerdictFanfare: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.28, 'triangle', 0.14, i * 0.09)),
  };
}
