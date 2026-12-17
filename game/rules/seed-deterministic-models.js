export const TOTAL_WORLDS = 12;
export const EDITIONS_PER_WORLD = 12;
export const TOTAL_MODELS = 144;

export function createSeededRng(seed) {
  let s = (seed >>> 0) || 0x9e3779b9;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashModelSeed(w, e, salt = 31337) {
  let h = 2166136261 ^ (salt >>> 0);
  for (const n of [w + 1, e + 1, (w * 17) ^ (e * 31)]) {
    h = Math.imul(h ^ (n & 0xff), 16777619);
    h = Math.imul(h ^ ((n >>> 8) & 0xff), 16777619);
  }
  return h >>> 0;
}

export function shuffleDeterministically(arr, rng) {
  const o = arr.slice();
  for (let i = o.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [o[i], o[j]] = [o[j], o[i]];
  }
  return o;
}

export function decodeModelNumber(num) {
  const n = Math.max(1, Math.min(TOTAL_MODELS, Math.floor(num)));
  const editionIndex = Math.floor((n - 1) / TOTAL_WORLDS);
  const worldIndex = (n - 1) % TOTAL_WORLDS;
  return { modelNumber: n, worldIndex, editionIndex, seed: hashModelSeed(worldIndex, editionIndex) };
}

export const encodeModelNumber = (w, e) => (((e % 12) + 12) % 12) * 12 + (((w % 12) + 12) % 12) + 1;
