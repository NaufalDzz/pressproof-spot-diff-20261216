// Wrong-tap hand-inked vermilion inkblot smudges (-5s) and dramatic amber-crimson urgency vignette.

import { PLATE_H, PLATE_W } from '../rules/mirrorCoords.js';
import { drawPill } from './waxMarkRings.js';

export const createSmudgeList = () => [];
export const pushWrongSmudge = (list, side, x, y, clockTime) => list.push({ side, x, y, bornAt: clockTime, life: 1.5 });

export function drawWrongSmudges(ctx, list, panelSide, clockTime) {
  ctx.save();
  for (let i = list.length - 1; i >= 0; i -= 1) {
    const s = list[i];
    const age = clockTime - s.bornAt;
    if (age > s.life) {
      list.splice(i, 1);
      continue;
    }
    if (s.side !== panelSide) continue;
    const lift = age * 10;
    ctx.globalAlpha = age > s.life - 0.4 ? Math.max(0, (s.life - age) / 0.4) : 1;

    ctx.fillStyle = 'rgba(168,26,20,.52)';
    ctx.beginPath();
    ctx.arc(s.x, s.y + 4, 18, 0, Math.PI * 2);
    for (const [dx, dy, r] of [[-16, 10, 7], [17, 7, 6.5], [-10, -10, 6], [12, -9, 5.5], [22, 16, 3.2], [-22, -4, 2.8]]) {
      ctx.moveTo(s.x + dx + r, s.y + dy);
      ctx.arc(s.x + dx, s.y + dy, r, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,148,118,.68)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(s.x, s.y + 4, 22, 0, Math.PI * 2);
    ctx.stroke();

    drawPill(ctx, s.x, s.y - 2 - lift, 60, 24, 12, 'rgba(28,8,8,.94)', '#ff7b64', '✕ -5s', '#ffd6ce', '800 12.5px sans-serif');
  }
  ctx.restore();
}

export function drawUrgencyVignette(ctx, timeLeft, clockTime) {
  if (timeLeft > 30 || timeLeft <= 0) return;
  const alpha = (0.28 + (1 - timeLeft / 30) * 0.32) * (0.72 + Math.sin(clockTime * 5.2) * 0.22);
  ctx.save();
  const g = ctx.createRadialGradient(PLATE_W * 0.5, PLATE_H * 0.5, PLATE_W * 0.3, PLATE_W * 0.5, PLATE_H * 0.5, PLATE_W * 0.64);
  g.addColorStop(0, 'rgba(220,90,24,0)');
  g.addColorStop(0.72, `rgba(232,102,28,${(alpha * 0.45).toFixed(3)})`);
  g.addColorStop(1, `rgba(218,52,18,${alpha.toFixed(3)})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PLATE_W, PLATE_H);
  ctx.strokeStyle = `rgba(255,152,64,${(alpha * 0.95).toFixed(3)})`;
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, PLATE_W - 6, PLATE_H - 6);
  ctx.restore();
}
