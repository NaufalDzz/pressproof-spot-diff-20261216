// Cached subtle rag-paper texture & engraved plate edge vignette applied identically to both plates.

import { PLATE_H, PLATE_W } from '../rules/mirrorCoords.js';

let cachedTile = null;

function ensureGrainTile() {
  if (cachedTile) return cachedTile;
  const tile = document.createElement('canvas');
  tile.width = 96;
  tile.height = 96;
  const ctx = tile.getContext('2d');
  let s = 1337;
  for (let y = 0; y < 96; y += 2) {
    for (let x = 0; x < 96; x += 2) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const v = (s >>> 24) & 255;
      if (v > 185 || v < 62) {
        ctx.fillStyle = v > 185 ? 'rgba(255,246,224,.045)' : 'rgba(42,26,14,.042)';
        ctx.fillRect(x, y, 2, 2);
      }
    }
  }
  return (cachedTile = tile);
}

export function applyPaperFinish(ctx) {
  ctx.save();
  const pat = ctx.createPattern(ensureGrainTile(), 'repeat');
  if (pat) {
    ctx.fillStyle = pat;
    ctx.fillRect(0, 0, PLATE_W, PLATE_H);
  }
  const vig = ctx.createRadialGradient(PLATE_W * 0.5, PLATE_H * 0.48, PLATE_W * 0.36, PLATE_W * 0.5, PLATE_H * 0.5, PLATE_W * 0.66);
  vig.addColorStop(0, 'rgba(36,22,10,0)');
  vig.addColorStop(1, 'rgba(26,15,7,.24)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, PLATE_W, PLATE_H);
  ctx.restore();
}
