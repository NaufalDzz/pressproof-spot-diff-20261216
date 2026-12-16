// Deterministic per-plate slip planner: assigns non-overlapping anchors, Slip Kinds, and culprit Imp tells.

import { createSeedRng, seededShuffle } from '../core/seedRng.js';
import { getSlipKind } from './slipKinds.js';
import { getImp, PRESS_IMPS } from './impDeduction.js';

const TINT_NAME = {
  beacon: 'rose', bird: 'crimson', cat: 'slate', citrusTree: 'teal', flowerpot: 'cobalt',
  lantern: 'mint', window: 'aqua', moon: 'blush', clock: 'mint', awning: 'teal',
};
const EXTRA_GROUPS = [
  ['brass bell', 'lantern beacon sign awning'],
  ['luna moth', 'window moon chimney vane'],
  ['wax ribbon', 'clock barrel wheel transom'],
  ['goldfinch', 'citrusTree flowerpot books fountain'],
];
const EXTRA_NAME = Object.fromEntries(EXTRA_GROUPS.flatMap(([v, ks]) => ks.split(' ').map((k) => [k, v])));
const VERBS = {
  OMITTED: (n) => `${n} vanished`, EXTRA: (n, m, p) => `extra ${EXTRA_NAME[p] || 'pennant'} on ${n}`,
  TINTED: (n, m, p) => `${n} went ${m.colorName || TINT_NAME[p] || 'teal'}`, TURNED: (n) => `${n} turned round`,
  COUNTED: (n, m) => `${n}: ${m.countText || '5 → 3'}`, MIRRORED: (n) => `${n} flipped across`,
  NUMERAL: (n, m) => `${n}: ${m.numeralText || '1894 → 1849'}`, CLOCK: (n, m) => `${n} → ${m.clockText || '3:45'}`,
  PATTERN: (n) => `${n} weave altered`, SHADOW: (n) => `${n} shadow flipped`, SHAPE: (n) => `${n} recut`,
  SHIFTED: (n) => `${n} slid off mark`, SIZED: (n) => `${n} shrank`, SWAPPED: (n) => `${n} swapped blooms`,
  TILTED: (n) => `${n} hangs askew`, LIT: (n) => `${n} snuffed dark`, SIGNAGE: (n) => `${n} lettering changed`,
  WEATHER: (n, m, p) => (p === 'moon' ? `${n} veiled by cloud` : `${n} smoke shifted wind`),
};

export function planPlateSlips(plate, world) {
  const rng = createSeedRng(plate.seed);
  const culprit = PRESS_IMPS[plate.culpritIndex % PRESS_IMPS.length];
  const pref = new Set(culprit.preferredKinds);

  const ordered = seededShuffle(world.anchors, rng);
  if (plate.number === 67 || plate.number === 88) ordered.sort((a, b) => (b.heroPriority || 0) - (a.heroPriority || 0));

  const picked = [];
  for (const a of ordered) {
    if (picked.length >= plate.slipCount) break;
    if (!picked.some((c) => Math.hypot(a.x - c.x, a.y - c.y) < a.r + c.r + 6)) picked.push(a);
  }

  const used = new Map();
  const assigned = new Array(picked.length).fill(null);
  let hits = 0;
  const target = Math.min(5, Math.max(4, Math.ceil(picked.length * 0.44)));

  const pickKind = (i, k) => {
    assigned[i] = k;
    used.set(k, (used.get(k) || 0) + 1);
    if (pref.has(k)) hits += 1;
  };

  picked.forEach((a, i) => a.preferKind && (plate.number === 67 || plate.number === 88) && pickKind(i, a.preferKind));
  for (let i = 0; i < picked.length && hits < target; i += 1) {
    if (assigned[i]) continue;
    const ch = picked[i].kinds.filter((k) => pref.has(k));
    if (ch.length) pickKind(i, ch[Math.floor(rng() * ch.length)]);
  }
  picked.forEach((a, i) => {
    if (assigned[i]) return;
    const non = a.kinds.filter((k) => !pref.has(k));
    const pool = (non.length ? non : a.kinds).slice().sort((x, y) => (used.get(x) || 0) - (used.get(y) || 0));
    pickKind(i, pool[0]);
  });

  const slips = picked.map((anchor, i) => {
    const kind = assigned[i];
    const info = getSlipKind(kind);
    const name = anchor.label.replace(/^the\s+/i, '');
    return {
      id: `${plate.number}-${anchor.id}`, anchorId: anchor.id, anchor,
      x: anchor.x, y: anchor.y, r: anchor.r, kind, kindLabel: info.label,
      impId: info.imp, impName: getImp(info.imp).name,
      logText: VERBS[kind] ? VERBS[kind](name, anchor.meta || {}, anchor.prop) : `${name} altered`,
      status: 'hidden', foundOrder: 0, foundAt: 0, variantSeed: Math.floor(rng() * 100000),
    };
  });

  return { culpritId: culprit.id, slips };
}
