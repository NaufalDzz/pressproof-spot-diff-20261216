const B = 'BOTH MODELS TURN TOGETHER [Q / E] — ';
const ROWS = [
  [1, 'I', 'Morning Bench', 'MORNING', 10, 2, 150, false, false, false, 3, 1, `${B}2 SLIPS HIDE ROUND THE BACK · MORNING BENCH`],
  [2, 'II', 'Turnaround Craft', 'TURNAROUND', 11, 3, 145, false, false, false, 3, 1.15, `${B}3 SLIPS HIDE ROUND THE BACK · INSPECT EAVES`],
  [3, 'III', 'Moving Sun', 'MOVING SUN', 12, 4, 140, true, false, false, 3, 1.3, `${B}4 SLIPS HIDE ROUND THE BACK · MOVING SUN SWEEPS SHADOWS`],
  [4, 'IV', 'Mirror Bench', 'MIRROR', 12, 4, 135, true, true, false, 3, 1.45, 'MIRROR BENCH — COPY TURNS IN MIRRORED LOCKSTEP · 4 SLIPS ROUND THE BACK'],
  [5, 'V', 'Sunset Lantern', 'SUNSET', 13, 5, 130, true, false, true, 3, 1.65, 'SUNSET LANTERN DUSK — TURN [Q / E] FOR BACK-SIDE SLIPS BEFORE NIGHTFALL'],
  [6, 'VI', 'Master Guild', 'MASTER', 14, 6, 125, true, true, true, 2, 2, 'MASTER GUILD TRIAL — 14 VERIFIED SLIPS · MOVING SUN, MIRROR BENCH & DUSK'],
];

export const BENCH_TIERS = ROWS.map((r) => ({
  id: r[0], roman: r[1], name: r[2], shortLabel: `TIER ${r[1]} · ${r[3]} (${r[4]})`,
  slipCount: r[4], backsideSlips: r[5], durationSec: r[6], movingSun: r[7],
  mirroredBench: r[8], sunsetLanterns: r[9], hintCharges: r[10], scoreMultiplier: r[11], hookText: r[12],
}));

export function tierForEditionIndex(i) {
  return BENCH_TIERS[Math.min(5, Math.floor(i / 2))];
}

export function tierById(id) {
  return BENCH_TIERS.find((t) => t.id === id) || BENCH_TIERS[2];
}
