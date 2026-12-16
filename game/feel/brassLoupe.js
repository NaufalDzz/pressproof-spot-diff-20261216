// Synchronized 2.4x HiDPI Brass Loupe magnifying Master & Proof simultaneously from 2x cached buffers.

import { logicalToProof, PLATE_H, PLATE_W, proofToLogical, STAGE_SCALE } from '../rules/mirrorCoords.js';
import { drawPill } from './waxMarkRings.js';

const R = 64;
const ZOOM = 2.4;

const grad = (ctx, x1, y1, x2, y2, stops) => {
  const g = ctx.createLinearGradient(x1, y1, x2, y2);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  return g;
};

export function drawBrassLoupe(ctx, sourceCanvas, loupePos, panelSide, transform) {
  if (!loupePos || !loupePos.visible) return;
  let { x: cx, y: cy } = loupePos;
  if (loupePos.side !== panelSide) {
    ({ x: cx, y: cy } = loupePos.side === 'proof' ? proofToLogical(cx, cy, transform) : logicalToProof(cx, cy, transform));
  }
  const dx = Math.max(R + 8, Math.min(PLATE_W - R - 8, cx));
  const dy = Math.max(R + 8, Math.min(PLATE_H - R - 8, cy));

  ctx.save();
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.58)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#2d1c0a';
  ctx.beginPath();
  ctx.arc(dx, dy, R + 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(dx, dy);
  ctx.rotate(Math.PI * 0.27);
  ctx.fillStyle = grad(ctx, 0, -6, 0, 6, [[0, '#4f2c12'], [0.5, '#8c5322'], [1, '#2b1608']]);
  ctx.strokeStyle = '#f0cc75';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(R + 3, -6, 36, 12, 5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(dx, dy, R, 0, Math.PI * 2);
  ctx.clip();
  const half = (R / ZOOM) * STAGE_SCALE;
  ctx.drawImage(sourceCanvas, cx * STAGE_SCALE - half, cy * STAGE_SCALE - half, half * 2, half * 2, dx - R, dy - R, R * 2, R * 2);
  const glare = ctx.createRadialGradient(dx - 22, dy - 22, 4, dx, dy, R);
  glare.addColorStop(0, 'rgba(255,250,232,.24)');
  glare.addColorStop(0.5, 'rgba(255,250,232,.03)');
  glare.addColorStop(1, 'rgba(20,14,6,.22)');
  ctx.fillStyle = glare;
  ctx.fillRect(dx - R, dy - R, R * 2, R * 2);
  ctx.strokeStyle = 'rgba(255,230,160,.5)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (const [x1, y1, x2, y2] of [[-10, 0, -3, 0], [3, 0, 10, 0], [0, -10, 0, -3], [0, 3, 0, 10]]) {
    ctx.moveTo(dx + x1, dy + y1);
    ctx.lineTo(dx + x2, dy + y2);
  }
  ctx.stroke();
  ctx.restore();

  const rim = grad(ctx, dx - R, dy - R, dx + R, dy + R, [[0, '#fae09b'], [0.4, '#a87624'], [0.7, '#f6d684'], [1, '#6f4812']]);
  for (const [col, lw] of [['#331d07', 8], [rim, 5]]) {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.arc(dx, dy, R + 2, 0, Math.PI * 2);
    ctx.stroke();
  }
  drawPill(ctx, dx, dy + R, 44, 16, 8, '#251506', '#f0c766', '2.4×', '#ffe59d');
  ctx.restore();
}
