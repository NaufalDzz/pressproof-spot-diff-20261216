// Gold-leaf confetti and wax-seal spark bursts on slip discovery and plate sealing.

import { logicalToProof } from '../rules/mirrorCoords.js';

export const createBurstSystem = () => [];

export function spawnSealBurst(particles, x, y, count = 18) {
  const colors = ['#f7d06b', '#e66c3e', '#fff2c2', '#d48d2b'];
  for (let i = 0; i < count; i += 1) {
    const a = (Math.PI * 2 * i) / count + (i % 3) * 0.14;
    const spd = 34 + (i % 5) * 18;
    particles.push({
      x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 18,
      size: 2.4 + (i % 3) * 1.2, color: colors[i % 4], age: 0, life: 0.62 + (i % 4) * 0.1,
    });
  }
}

export function stepAndDrawBursts(ctx, particles, dt, side, transform, shouldStep) {
  if (!particles.length) return;
  ctx.save();
  for (let i = particles.length - 1; i >= 0; i -= 1) {
    const p = particles[i];
    if (shouldStep) {
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 90 * dt;
      if (p.age >= p.life) {
        particles.splice(i, 1);
        continue;
      }
    }
    const pos = side === 'proof' ? logicalToProof(p.x, p.y, transform) : { x: p.x, y: p.y };
    ctx.globalAlpha = Math.max(0, 1 - p.age / p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
