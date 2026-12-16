// Four illustrated Press Imps ("Printer's Devils") and clue-pip deduction logic.

import { B } from '../scenes/inkBrush.js';

const SPECS = [
  ['pip', 'Inky Pip', 'omits & erases', '#7d2a25', '#263447', '#e2a346', 'magpie', ['OMITTED', 'LIT', 'SHADOW', 'SIGNAGE']],
  ['bram', 'Tinker Bram', 'tilts & turns', '#8a5522', '#76492a', '#d8b058', 'dormouse', ['TURNED', 'TILTED', 'CLOCK', 'MIRRORED', 'SHIFTED']],
  ['wren', 'Dapple Wren', 'tints & swaps', '#256b64', '#347d64', '#f0b84e', 'chameleon', ['TINTED', 'SWAPPED', 'PATTERN', 'SHAPE', 'WEATHER']],
  ['cob', 'Twill Cob', 'counts & doubles', '#5c427d', '#4c3a67', '#e0b35e', 'owl', ['COUNTED', 'EXTRA', 'NUMERAL', 'SIZED']],
];

export const PRESS_IMPS = SPECS.map(([id, name, tagline, badgeColor, coat, accent, species, preferredKinds]) => ({
  id, name, tagline, badgeColor, coat, accent, species, preferredKinds,
}));
export const IMP_MAP = Object.fromEntries(PRESS_IMPS.map((imp) => [imp.id, imp]));
export const getImp = (id) => IMP_MAP[id] || PRESS_IMPS[0];

export function computeImpTells(slips) {
  const counts = { pip: 0, bram: 0, wren: 0, cob: 0 };
  for (const s of slips) {
    if ((s.status === 'found' || s.status === 'dried') && counts[s.impId] !== undefined) counts[s.impId] += 1;
  }
  return counts;
}

export function leadingImpCandidate(tells) {
  let imp = null;
  let count = 0;
  for (const p of PRESS_IMPS) {
    if ((tells[p.id] || 0) > count) {
      count = tells[p.id];
      imp = p;
    }
  }
  return { imp, count };
}

export function drawImpPortrait(ctx, impId, w, h) {
  const imp = getImp(impId);
  const ink = '#2a1a10';
  ctx.save();
  B.grad(ctx, 0, 0, w, h, '#fcf3dc', '#e6d0a2');
  const s = Math.min(w, h) / 56;
  ctx.translate(w * 0.5, h * 0.52);
  ctx.scale(s, s);
  ctx.lineJoin = 'round';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;

  ctx.fillStyle = imp.coat;
  ctx.beginPath();
  ctx.ellipse(0, 22, 20, 14, 0, Math.PI, Math.PI * 2);
  ctx.lineTo(20, 30);
  ctx.lineTo(-20, 30);
  ctx.closePath();
  B.fs(ctx);
  B.poly(ctx, [[-6, 13], [6, 13], [3, 22], [-3, 22]], imp.accent);

  if (imp.species === 'magpie') {
    B.arc(ctx, 0, -2, 13.5, '#252c36', ink);
    B.arc(ctx, 0, 3, 8.5, '#f8f0dc');
    B.poly(ctx, [[-12, -12], [12, -12], [7, -21], [-8, -20]], '#8b2d22');
    B.poly(ctx, [[0, 0], [8, 3], [0, 6]], '#ebaa38');
  } else if (imp.species === 'dormouse') {
    for (const sx of [-11, 11]) {
      B.arc(ctx, sx, -13, 6.5, '#b48155', ink);
      B.arc(ctx, sx, -13, 3.2, '#e7b58a');
    }
    B.arc(ctx, 0, -2, 13, '#c49164', ink);
    for (const gx of [-5.5, 5.5]) {
      B.arc(ctx, gx, -11, 4.4, '#e6bd5c', ink);
      B.arc(ctx, gx, -11, 2.3, '#7fc2cf');
    }
  } else if (imp.species === 'chameleon') {
    B.arc(ctx, 0, -2, 13.5, '#53a668', ink);
    ctx.fillStyle = '#b83c34';
    ctx.beginPath();
    ctx.ellipse(1, -14, 14, 6, -0.18, 0, Math.PI * 2);
    B.fs(ctx);
    B.arc(ctx, -7, 4, 2.2, '#f2a541');
    B.arc(ctx, 7, 4, 2.2, '#e26a7a');
  } else {
    B.poly(ctx, [[-12, -10], [-14, -20], [-4, -13], [4, -13], [14, -20], [12, -10]], '#8b71a8');
    B.arc(ctx, 0, -1, 13, '#c8b8d8', ink);
    ctx.lineWidth = 1.8;
    B.arc(ctx, -5.5, -2, 4.5, null, '#d4a13c');
    B.arc(ctx, 5.5, -2, 4.5, null, '#d4a13c');
    B.poly(ctx, [[0, 1], [3, 5], [-3, 5]], '#ebaa38');
  }

  ctx.lineWidth = 1.5;
  const ey = imp.species === 'chameleon' ? -3 : -2;
  for (const ex of [-5.2, 5.2]) {
    B.arc(ctx, ex, ey, 3.1, '#fffdf5', ink);
    B.arc(ctx, ex + 0.5, ey, 1.5, '#1b1109');
  }
  if (imp.species !== 'magpie' && imp.species !== 'owl') {
    ctx.beginPath();
    ctx.arc(0, 3.5, 4.5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}
