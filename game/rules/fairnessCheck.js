// In-engine pixel-exact fairness verification: overlap audit, per-slip pixel delta, and zero-drift check.

import { applyProofTransform, PLATE_H, PLATE_W } from './mirrorCoords.js';

export function checkHitboxSpacing(slips, minGap = 6) {
  const overlaps = [];
  for (let i = 0; i < slips.length; i += 1) {
    for (let j = i + 1; j < slips.length; j += 1) {
      const dist = Math.hypot(slips[i].x - slips[j].x, slips[i].y - slips[j].y);
      const needed = slips[i].r + slips[j].r + minGap;
      if (dist < needed) overlaps.push({ a: slips[i].anchorId, b: slips[j].anchorId, dist: Math.round(dist), needed });
    }
  }
  return overlaps;
}

export function auditPlatePixelFairness(masterCanvas, proofCanvas, slips, transform) {
  const sample = (src, mode) => {
    const c = document.createElement('canvas');
    c.width = PLATE_W;
    c.height = PLATE_H;
    const ctx = c.getContext('2d');
    applyProofTransform(ctx, mode, PLATE_W, PLATE_H);
    ctx.drawImage(src, 0, 0, PLATE_W, PLATE_H);
    return ctx.getImageData(0, 0, PLATE_W, PLATE_H).data;
  };
  const dataA = sample(masterCanvas, 'normal');
  const dataB = sample(proofCanvas, transform);
  const inside = slips.map(() => 0);
  let strayPixels = 0;

  for (let y = 0; y < PLATE_H; y += 1) {
    for (let x = 0; x < PLATE_W; x += 1) {
      const i = (y * PLATE_W + x) * 4;
      if (Math.abs(dataA[i] - dataB[i]) + Math.abs(dataA[i + 1] - dataB[i + 1]) + Math.abs(dataA[i + 2] - dataB[i + 2]) < 24) continue;
      const hit = slips.findIndex((s) => Math.hypot(x - s.x, y - s.y) <= s.r + 3);
      if (hit >= 0) inside[hit] += 1;
      else strayPixels += 1;
    }
  }

  return {
    overlaps: checkHitboxSpacing(slips),
    strayPixels,
    minSlipPixels: inside.length ? Math.min(...inside) : 0,
    perSlip: slips.map((s, i) => ({ anchorId: s.anchorId, kind: s.kind, changedPixels: inside[i] })),
  };
}
