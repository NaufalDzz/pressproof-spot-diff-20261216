// Mirror- and invert-aware Lantern Hint halo illuminating a fair search zone around one unfound slip.

import { logicalToProof, PLATE_H, PLATE_W } from '../rules/mirrorCoords.js';
import { drawPill } from './waxMarkRings.js';

export const createLanternHint = () => ({ active: false, slipId: null, x: 0, y: 0, radius: 64, startedAt: 0, duration: 7.5 });

export function triggerLanternHint(hint, slips, clockTime) {
  const target = slips.find((s) => s.status === 'hidden');
  if (!target) return false;
  Object.assign(hint, {
    active: true, slipId: target.id,
    x: target.x + ((target.variantSeed % 17) - 8) * 1.4,
    y: target.y + (((target.variantSeed >> 4) % 17) - 8) * 1.4,
    radius: Math.max(56, target.r + 28), startedAt: clockTime,
  });
  return true;
}

export const clearLanternIfFound = (h, id) => {
  if (h.active && h.slipId === id) Object.assign(h, { active: false, slipId: null });
};

export function drawLanternHalo(ctx, hint, side, transform, clockTime) {
  if (!hint.active) return;
  if (clockTime - hint.startedAt > hint.duration) return (hint.active = false);
  const pos = side === 'proof' ? logicalToProof(hint.x, hint.y, transform) : { x: hint.x, y: hint.y };
  const r = hint.radius * (1 + Math.sin(clockTime * 4.5) * 0.04);

  ctx.save();
  const g = ctx.createRadialGradient(pos.x, pos.y, r * 0.12, pos.x, pos.y, r);
  g.addColorStop(0, 'rgba(182,134,255,.24)');
  g.addColorStop(0.68, 'rgba(155,102,245,.16)');
  g.addColorStop(1, 'rgba(155,102,245,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(220,190,255,.92)';
  ctx.lineWidth = 2.2;
  ctx.setLineDash([7, 5]);
  ctx.stroke();
  ctx.setLineDash([]);

  if (side === 'proof') {
    const lx = Math.max(58, Math.min(PLATE_W - 58, pos.x));
    const ly = pos.y - r < 46 ? Math.min(PLATE_H - 22, pos.y + r + 14) : pos.y - r - 11;
    drawPill(ctx, lx, ly, 92, 17, 8, 'rgba(20,14,34,.9)', '#cbb0fa', 'LANTERN HINT', '#f2e4ff');
  }
  ctx.restore();
}
