// Deterministic 32-bit PRNG (Mulberry32) and deterministic shuffle for reproducible 144-plate layouts.

export function createSeedRng(seed) {
  let state = (seed >>> 0) || 1;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle(list, rng) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function hashPlateSeed(a, b, c) {
  let h = 2166136261 >>> 0;
  for (const v of [a, b, c]) h = Math.imul(h ^ (v >>> 0), 16777619) >>> 0;
  return h || 1;
}
