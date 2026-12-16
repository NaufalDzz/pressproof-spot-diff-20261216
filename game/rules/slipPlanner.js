import { createRng, pick, shuffle } from '../core/seedRng.js';
import { APPRENTICES } from './apprentices.js';

const VERBS = {
  MISSING: 'vanished',
  EXTRA: 'gained an ornament',
  RECOLORED: 'repainted rival hue',
  TURNED: 'spun round',
  TILTED: 'leans askew',
  SWAPPED: 'swapped trim',
  SCALED: 'carved oversized',
  MOVED: 'slid across plaza',
  CLOCK_HANDS: 'reads 3:45',
  OPEN_SHUT: 'shutters swung wide',
  COUNTED: 'count changed',
  PATTERN: 'stripes rewoven',
  FLAG_DIR: 'pennant reversed',
  SMOKE_STEAM: 'smoke stopped',
  LANTERN_LIT: 'lantern lit amber',
  HEIGHT_TIER: 'raised a tier',
  ROOF_PITCH: 'roof reshaped',
  BACK_HIDDEN: 'altered round back',
  SHADOW_CAST: 'casts rival shadow',
  MIRROR_BENCH: 'crest mirrored',
};

function distXZ(a, b) {
  return Math.hypot(a[0] - b[0], a[2] - b[2]);
}

function chooseKind(prop, culprit, tier, rng, used, forced) {
  if (forced && prop.kinds.includes(forced)) return forced;
  const allowed = prop.kinds.filter((k) => (
    (k !== 'MIRROR_BENCH' || tier.mirrored) && (k !== 'BACK_HIDDEN' || prop.backSide)
  ));
  const pool = allowed.length > 0 ? allowed : prop.kinds;
  const culpritHits = pool.filter((k) => culprit.kinds.includes(k));
  const freshCulprit = culpritHits.filter((k) => !used.has(k));
  if (freshCulprit.length > 0 && rng() < 0.65) return pick(rng, freshCulprit);
  const freshAny = pool.filter((k) => !used.has(k));
  if (freshAny.length > 0) return pick(rng, freshAny);
  if (culpritHits.length > 0 && rng() < 0.55) return pick(rng, culpritHits);
  return pick(rng, pool);
}

export function planModelSlips({ modelNumber, world, tier, editionIndex }) {
  const rng = createRng(modelNumber * 7919 + world.index * 104729 + tier.id * 997 + editionIndex * 313);
  const culprit = APPRENTICES[(modelNumber + world.index + tier.id + 1) % APPRENTICES.length];
  const frontPool = shuffle(rng, world.propSpecs.filter((p) => !p.backSide));
  const backPool = shuffle(rng, world.propSpecs.filter((p) => p.backSide));
  const targetBack = Math.min(tier.backQuota, backPool.length);
  const chosen = [];
  const keys = new Set();

  function take(pool, needed, minDist) {
    let added = 0;
    for (const pass of [minDist, 0]) {
      for (const p of pool) {
        if (added >= needed) break;
        if (keys.has(p.key)) continue;
        if (pass > 0 && !chosen.every((c) => distXZ(c.anchor, p.anchor) >= pass)) continue;
        chosen.push(p);
        keys.add(p.key);
        added += 1;
      }
    }
  }

  take(frontPool, tier.slips - targetBack, 1.35);
  take(backPool, targetBack, 1.25);

  const used = new Set();
  const slips = [];
  let hits = 0;

  for (let i = 0; i < chosen.length; i += 1) {
    const p = chosen[i];
    let forced = null;
    if (tier.mirrored && !used.has('MIRROR_BENCH') && p.kinds.includes('MIRROR_BENCH')) {
      forced = 'MIRROR_BENCH';
    } else if (p.backSide && !used.has('BACK_HIDDEN') && p.kinds.includes('BACK_HIDDEN')) {
      forced = 'BACK_HIDDEN';
    } else if (hits < 4) {
      const m = p.kinds.find((k) => culprit.kinds.includes(k) && !used.has(k))
        || p.kinds.find((k) => culprit.kinds.includes(k));
      if (m && (i % 2 === 0 || chosen.length - i <= 4 - hits)) forced = m;
    }
    const kind = chooseKind(p, culprit, tier, rng, used, forced);
    used.add(kind);
    if (culprit.kinds.includes(kind)) hits += 1;
    slips.push({
      id: `s${i + 1}`,
      index: i + 1,
      propKey: p.key,
      label: p.label,
      kind,
      anchor: p.anchor.slice(),
      radius: p.radius || 0.72,
      backSide: Boolean(p.backSide),
      variant: Math.floor(rng() * 3),
      description: `${p.label} ${VERBS[kind] || 'altered'}`,
    });
  }

  return { culpritId: culprit.id, slips };
}
