// Live Brass Ink Roller: sweeps right-to-left across Proof, drying unfound slips permanently unless pushed back.

import { logicalToProof, PLATE_H, PLATE_W } from '../rules/mirrorCoords.js';

export const createInkRoller = () => ({
  active: false, sweeping: false, cycleDuration: 15, countdown: 15, sweepDuration: 5.5, x: PLATE_W + 24, prevX: PLATE_W + 24,
});

export function resetInkRoller(roller, room) {
  const cyc = room.rollerCycle || 15;
  Object.assign(roller, { active: Boolean(room.inkRoller), cycleDuration: cyc, countdown: cyc, sweeping: false, x: PLATE_W + 24, prevX: PLATE_W + 24 });
}

export function pushBackInkRoller(roller, bonus = 6) {
  if (!roller.active) return;
  if (roller.sweeping) {
    roller.x = Math.min(PLATE_W + 20, roller.x + 115);
    roller.prevX = roller.x;
  } else roller.countdown = Math.min(roller.cycleDuration + 4, roller.countdown + bonus);
}

export function stepInkRoller(roller, dt, slips, transform, onDrySlip) {
  if (!roller.active) return;
  if (!roller.sweeping) {
    roller.countdown -= dt;
    if (roller.countdown <= 0) Object.assign(roller, { sweeping: true, x: PLATE_W + 12, prevX: PLATE_W + 12 });
    return;
  }
  roller.prevX = roller.x;
  roller.x -= ((PLATE_W + 32) / roller.sweepDuration) * dt;
  for (const slip of slips) {
    if (slip.status !== 'hidden') continue;
    const p = logicalToProof(slip.x, slip.y, transform);
    if (p.x <= roller.prevX && p.x >= roller.x) onDrySlip(slip);
  }
  if (roller.x < -20) Object.assign(roller, { sweeping: false, countdown: roller.cycleDuration, x: PLATE_W + 24, prevX: PLATE_W + 24 });
}

function band(ctx, x1, x2, stops) {
  const g = ctx.createLinearGradient(x1, 0, x2, 0);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  ctx.fillStyle = g;
  ctx.fillRect(x1, 0, x2 - x1, PLATE_H);
}

export function drawInkRollerOverlay(ctx, roller) {
  if (!roller.active || !roller.sweeping) return;
  const rx = roller.x;
  if (rx < -18 || rx > PLATE_W + 18) return;
  ctx.save();
  band(ctx, rx, rx + 76, [[0, 'rgba(246,212,134,.24)'], [0.3, 'rgba(34,21,12,.16)'], [1, 'rgba(18,12,8,0)']]);
  band(ctx, rx - 14, rx + 14, [[0, 'rgba(255,224,152,0)'], [0.5, 'rgba(255,238,190,.65)'], [1, 'rgba(255,224,152,0)']]);
  band(ctx, rx - 3.2, rx + 3.2, [[0, '#8d5b1f'], [0.35, '#fff6dc'], [0.65, '#f0be5b'], [1, '#58330e']]);
  ctx.fillStyle = '#d6a244';
  ctx.strokeStyle = '#321c07';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(rx - 8, 2, 16, 12, 3);
  ctx.roundRect(rx - 8, PLATE_H - 14, 16, 12, 3);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
