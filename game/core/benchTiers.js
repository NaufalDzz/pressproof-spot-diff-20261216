const RAW_TIERS = [
  [1, 'I', 'Morning Bench', 'I MORNING', 9, 2, 120, 18, false, false, false, 0.28, '#b66f24'],
  [2, 'II', 'Turnaround Craft', 'II TURNAROUND', 10, 4, 130, 17, false, false, false, 0.34, '#9a4f2b'],
  [3, 'III', 'Moving Sun', 'III MOVING SUN', 11, 4, 135, 16, true, false, false, 0.24, '#8f3424'],
  [4, 'IV', 'Mirror Bench', 'IV MIRROR', 12, 4, 145, 16, true, true, false, 0.36, '#3c5a78'],
  [5, 'V', 'Lantern Dusk', 'V DUSK', 14, 5, 155, 15, true, false, true, 0.78, '#5a3a7a'],
  [6, 'VI', "Master's Guild Trial", 'VI TRIAL', 16, 6, 175, 14, true, false, false, 0.22, '#6d2534'],
];

export const BENCH_TIERS = RAW_TIERS.map((t) => ({
  id: t[0],
  roman: t[1],
  name: t[2],
  shortName: t[3],
  slips: t[4],
  backQuota: t[5],
  durationSec: t[6],
  pinIntervalSec: t[7],
  movingSun: t[8],
  mirrored: t[9],
  duskMode: t[10],
  startSunPhase: t[11],
  badgeTone: t[12],
}));

export const MODELS_PER_TIER = 24;
export const TOTAL_MODELS = BENCH_TIERS.length * MODELS_PER_TIER;
export const TOTAL_SLIPS = BENCH_TIERS.reduce((acc, tier) => acc + tier.slips * MODELS_PER_TIER, 0);

export function getTierById(tierId) {
  return BENCH_TIERS.find((tier) => tier.id === tierId) || BENCH_TIERS[0];
}
