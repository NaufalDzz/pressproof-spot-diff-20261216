import { shuffleDeterministically } from './seed-deterministic-models.js';

const SPECS = [
  ['clock-hands', 'CLOCK', '#1b64c2', 'Clock Hands', 'Dial hands set to rival hour.'],
  ['recolored', 'RECOLORED', '#c4345c', 'Repainted', 'Hull or trim painted rival hue.'],
  ['turned', 'TURNED', '#cf7416', 'Turned Round', 'Prop pivoted on its base.'],
  ['omitted', 'OMITTED', '#b82520', 'Pinched Away', 'Visible fixture omitted on copy.'],
  ['added', 'ADDED', '#218051', 'Slipped In', 'Extra prop slipped onto bench.'],
  ['pennant-wind', 'PENNANT', '#9c3498', 'Wind Flipped', 'Spire flag streams opposite way.'],
  ['tilted', 'TILTED', '#a86214', 'Tilted Askew', 'Tree or lamp canted off true.'],
  ['striped', 'STRIPED', '#236e8c', 'Stripe Swap', 'Awning stripes swapped in hue.'],
  ['shutters-shut', 'SHUTTERS', '#5c4b9e', 'Shutters Shut', 'Open shutters slammed shut.'],
  ['lantern-lit', 'LANTERN', '#d48215', 'Lantern Glow', 'Lamp glow shifted or lit.'],
  ['slid', 'SLID', '#39735a', 'Shifted Spot', 'Cart nudged along cobbles.'],
  ['mirrored', 'MIRRORED', '#2c5ba8', 'Mirrored', 'Banner flipped left-to-right.'],
  ['scaled', 'SCALED', '#944a2a', 'Wrong Scale', 'Prop carved visibly larger.'],
  ['lifted', 'LIFTED', '#4c7a26', 'Hoisted Up', 'Fixture hoisted higher up.'],
  ['smoke-stopped', 'SMOKE', '#616d78', 'Smoke Gone', 'Chimney plume snuffed out.'],
  ['count-changed', 'COUNT', '#1f7a8c', 'Count Off', 'Cluster missing painted items.'],
  ['roof-swapped', 'ROOF', '#b54624', 'Roof Retiled', 'Pitched roof retiled in slate.'],
  ['shadow-cast', 'SHADOW', '#453c6e', 'Shadow Shift', 'Finial turned under moving sun.'],
  ['stretched', 'STRETCHED', '#7d4d25', 'Stretched', 'Spire or tree stretched tall.'],
  ['sign-inverted', 'SIGN', '#b52f46', 'Sign Flipped', 'Stall emblem flipped in color.'],
];

export const SLIP_KINDS = SPECS.map(([id, badge, color, label, desc]) => ({ id, badge, color, label, desc }));
export const getSlipKindMeta = (id) => SLIP_KINDS.find((k) => k.id === id) || SLIP_KINDS[0];
const dist3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

function pickSpaced(pool, count, chosen) {
  const out = [];
  for (const t of pool) {
    if (out.length >= count) break;
    if (chosen.every((c) => dist3(c.anchor, t.anchor) >= 1.06)) {
      out.push(t);
      chosen.push(t);
    }
  }
  return out;
}

function makeSlip(i, t, kind, hemi, note, shortNote, params) {
  return {
    index: i + 1, id: `slip-${i + 1}-${t.id}`, targetId: t.id, kind, kindMeta: getSlipKindMeta(kind),
    hemisphere: hemi, note, shortNote, params, anchor: t.anchor.slice(), facing: t.facing.slice(),
    found: false, foundOrder: 0, currentlyVisible: hemi !== 'back', hiddenRoundBack: hemi === 'back',
  };
}

export function planFairModelSlips(targets, tier, rng, culprit, hero = null) {
  if (hero?.length) {
    return hero.map((sp, i) => {
      const t = targets.find((x) => x.id === sp.targetId) || targets[i % targets.length];
      return makeSlip(i, t, sp.kind, sp.hemisphere || t.hemisphere || 'front', sp.note || t.defaultNote, sp.shortNote || t.label, sp.params || {});
    });
  }
  const chosen = [];
  const back = pickSpaced(shuffleDeterministically(targets.filter((t) => t.hemisphere === 'back'), rng), tier.backsideSlips, chosen);
  const front = pickSpaced(shuffleDeterministically(targets.filter((t) => t.hemisphere !== 'back'), rng), Math.max(0, tier.slipCount - back.length), chosen);
  return [...front, ...back].map((t, i) => {
    const allowed = t.allowedKinds?.length ? t.allowedKinds : ['recolored', 'turned', 'omitted'];
    const sig = allowed.find((k) => culprit.signatureKinds.includes(k));
    const kind = i % 3 === 0 && sig ? sig : allowed[Math.floor(rng() * allowed.length)];
    return makeSlip(i, t, kind, t.hemisphere || 'front', `${t.label} — ${getSlipKindMeta(kind).label.toLowerCase()}`, t.label, {});
  });
}
