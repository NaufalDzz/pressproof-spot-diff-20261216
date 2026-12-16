// Hand-inked sepia linework, watercolor architecture, and declarative anchor/world builder for all 12 worlds.

import { INK, INK_SOFT } from './worldPalette.js';
import { createSeedRng } from '../core/seedRng.js';

const KINDS = Object.fromEntries([
  ['moon', 'MIRRORED WEATHER TINTED SIZED'], ['bird', 'TURNED OMITTED TINTED SHIFTED'],
  ['vane', 'TURNED TILTED TINTED EXTRA'], ['chimney', 'WEATHER COUNTED TINTED OMITTED'],
  ['beacon', 'LIT TINTED EXTRA SIZED'], ['window', 'SHAPE LIT COUNTED TINTED'],
  ['clock', 'CLOCK TINTED SIZED EXTRA'], ['banner', 'PATTERN TINTED TILTED OMITTED'],
  ['transom', 'NUMERAL SHAPE TINTED SIGNAGE'], ['lantern', 'LIT TINTED OMITTED EXTRA'],
  ['sign', 'SIGNAGE TILTED SWAPPED TINTED'], ['awning', 'COUNTED TINTED PATTERN TILTED'],
  ['barrel', 'COUNTED SHADOW TINTED EXTRA'], ['cat', 'OMITTED TURNED TINTED SHIFTED'],
  ['flowerpot', 'SWAPPED COUNTED TINTED SHADOW'], ['boat', 'SHIFTED TURNED TINTED COUNTED'],
  ['citrusTree', 'COUNTED SWAPPED TINTED SHADOW'], ['wateringCan', 'TURNED SIZED TINTED SHADOW'],
  ['books', 'COUNTED TINTED SWAPPED SHADOW'], ['fountain', 'COUNTED LIT TINTED OMITTED'],
  ['wheel', 'COUNTED TURNED TINTED SIZED'], ['kite', 'SHAPE TINTED MIRRORED OMITTED'],
].map(([k, v]) => [k, v.split(' ')]));

const GROUNDED = new Set(['barrel', 'cat', 'flowerpot', 'citrusTree', 'wateringCan', 'books']);
const WIDE = new Set(['awning', 'boat', 'fountain', 'citrusTree']);

export function buildAnchors(rows) {
  return rows.map((row, idx) => {
    const named = typeof row[0] === 'string';
    const [id, x, y, prop, label, opt, r] = named
      ? (typeof row[3] === 'number' ? [row[0], row[1], row[2], row[4], row[5], row[6], row[3]] : row)
      : [`${row[2]}-${idx}`, row[0], row[1], row[2], row[3], row[4], row[5]];
    let extra = {};
    if (typeof opt === 'string') extra = { color: opt };
    else if (Array.isArray(opt)) {
      extra = prop === 'transom'
        ? { meta: { baseNumeral: opt[0], altNumeral: opt[1], numeralText: `${opt[0]} → ${opt[1]}` } }
        : { meta: { baseSign: opt[0], altSign: opt[1] } };
    } else if (opt) extra = opt;
    return {
      id, x, y, r: r || (WIDE.has(prop) ? 29 : 27), prop, label,
      kinds: extra.kinds || KINDS[prop] || ['TINTED', 'OMITTED'],
      hasBaseShadow: extra.hasBaseShadow ?? GROUNDED.has(prop),
      ...extra,
    };
  });
}

export const makeWorld = (id, title, location, rows, drawBackdrop) => ({
  id, title, location, anchors: buildAnchors(rows), drawBackdrop,
});

const fs = (ctx) => {
  ctx.fill();
  ctx.stroke();
};

const arc = (ctx, x, y, r, fill, stroke) => {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
};

const box = (ctx, x, y, w, h, fill) => {
  if (fill) ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);
};

const poly = (ctx, pts, fill) => {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  if (fill) ctx.fillStyle = fill;
  fs(ctx);
};

const grad = (ctx, x, y, w, h, top, bot, mid = null) => {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, top);
  if (mid) g.addColorStop(0.58, mid);
  g.addColorStop(1, bot);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
};

const line = (ctx, x1, y1, x2, y2) => {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
};

const hatch = (ctx, x, y, w, h, step = 7, alpha = 0.16) => {
  ctx.strokeStyle = `rgba(30,16,8,${alpha})`;
  ctx.lineWidth = 1;
  for (let i = -h; i < w; i += step) {
    const x1 = Math.max(x, x + i);
    const y1 = y + Math.max(0, -i);
    const len = Math.min(x + w - x1, y + h - y1);
    if (len > 2) line(ctx, x1, y1, x1 + len, y1 + len);
  }
};

const halo = (ctx, x, y, r, color = 'rgba(255,214,118,.36)') => {
  const g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,214,118,0)');
  arc(ctx, x, y, r, g);
};

const sky = (ctx, w, h, pal, seed = 1) => {
  grad(ctx, 0, 0, w, h, pal.top, pal.horizon, pal.mid);
  const rng = createSeedRng(seed + 19);
  for (let i = 0; i < pal.stars; i += 1) arc(ctx, rng() * w, 8 + rng() * h * 0.42, 0.7 + rng() * 1.4, i % 5 === 0 ? 'rgba(255,232,168,.92)' : 'rgba(255,248,228,.72)');
  const [cf, rf] = pal.isNight ? ['rgba(182,168,205,.14)', 'rgba(248,186,122,.12)'] : ['rgba(255,246,226,.38)', 'rgba(255,222,166,.34)'];
  for (let c = 0; c < 4; c += 1) {
    const cx = 42 + c * 150 + (rng() - 0.5) * 32;
    const cy = 42 + (c % 2) * 30 + rng() * 14;
    const rw = 54 + rng() * 28;
    ctx.fillStyle = cf;
    ctx.beginPath();
    for (const [ox, oy, rx, ry, rot] of [[0, 0, rw, 11, 0], [-rw * 0.3, -6, rw * 0.48, 12, -0.08], [rw * 0.25, -5, rw * 0.42, 10, 0.06]]) ctx.ellipse(cx + ox, cy + oy, rx, ry, rot, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = rf;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 5, rw * 0.82, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
};

const water = (ctx, yStart, w, h, pal, seed = 1) => {
  grad(ctx, 0, yStart, w, h - yStart, pal.waterTop, pal.waterBot);
  const rng = createSeedRng(seed + 77);
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 46; i += 1) {
    const rx = rng() * (w - 40) + 10;
    const ry = yStart + 6 + rng() * (h - yStart - 14);
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(255,222,146,.38)' : 'rgba(255,248,232,.16)';
    line(ctx, rx, ry, rx + 14 + rng() * 34, ry);
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  line(ctx, 0, yStart, w, yStart);
};

const win = (ctx, x, y, w, h, arched = false, glow = '#ffdb7a') => {
  ctx.save();
  halo(ctx, x + w * 0.5, y + h * 0.5, Math.max(w, h) * 1.1, 'rgba(255,224,132,0.28)');
  ctx.fillStyle = glow;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  if (arched) ctx.roundRect(x, y, w, h, [w * 0.5, w * 0.5, 2, 2]);
  else ctx.rect(x, y, w, h);
  fs(ctx);
  ctx.strokeStyle = '#3d281b';
  ctx.lineWidth = 1.4;
  line(ctx, x + w * 0.5, y, x + w * 0.5, y + h);
  line(ctx, x, y + h * 0.52, x + w, y + h * 0.52);
  ctx.strokeStyle = INK;
  box(ctx, x - 3, y + h, w + 6, 4, '#c5a57a');
  ctx.restore();
};

const rows = (ctx, specs, glow) => {
  for (const [x, y, w, h, roofH, wall, shade, roof, timber, wins, door] of specs) {
    ctx.save();
    ctx.lineJoin = 'round';
    grad(ctx, x, y, w, h, wall, shade);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(42,26,16,.13)';
    ctx.lineWidth = 1;
    for (let ly = y + 14; ly < y + h - 8; ly += 14) line(ctx, x + 3, ly, x + w - 3, ly);
    if (timber) {
      ctx.strokeStyle = '#4e3523';
      ctx.lineWidth = 3;
      for (const [a, b, c, d] of [[x + 4, y + h * 0.48, x + w - 4, y + h * 0.48], [x + w * 0.5, y + 4, x + w * 0.5, y + h - 4], [x + 4, y + h * 0.48, x + w * 0.25, y + 4], [x + w - 4, y + h * 0.48, x + w * 0.75, y + 4]]) line(ctx, a, b, c, d);
    }
    if (roofH > 0) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      poly(ctx, [[x - 8, y + 2], [x + w * 0.5, y - roofH], [x + w + 8, y + 2]], roof);
      ctx.strokeStyle = 'rgba(30,14,8,.24)';
      ctx.lineWidth = 1.1;
      for (let t = 1; t <= 4; t += 1) {
        const hw = (w * 0.5 + 6) * (t / 5);
        line(ctx, x + w * 0.5 - hw, y - roofH * (1 - t / 5), x + w * 0.5 + hw, y - roofH * (1 - t / 5));
      }
    }
    for (const s of wins || []) win(ctx, x + s[0], y + s[1], s[2] || 22, s[3] || 30, Boolean(s[4]), glow);
    if (door) {
      const [rx, dw, dh, col] = door;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      for (const [dx, dy, ww, hh, rr, fl] of [[x + rx, y + h - dh, dw, dh, [dw * 0.45, dw * 0.45, 0, 0], col || '#5e3422'], [x + rx + 5, y + h - dh + 6, dw - 10, dh * 0.42, [6, 6, 1, 1], glow]]) {
        ctx.fillStyle = fl;
        ctx.beginPath();
        ctx.roundRect(dx, dy, ww, hh, rr);
        fs(ctx);
      }
    }
    ctx.restore();
  }
};

const cobble = (ctx, yStart, w, h, base = '#78685a', stone = '#938171') => {
  grad(ctx, 0, yStart, w, h - yStart, base, '#4c4037');
  ctx.strokeStyle = INK_SOFT;
  ctx.lineWidth = 1.1;
  for (let row = 0; row < 7; row += 1) {
    const ry = yStart + 7 + row * 15;
    if (ry > h) break;
    const step = 24 + row * 3;
    for (let cx = -10 + (row % 2) * (step * 0.5); cx < w + 10; cx += step) {
      ctx.fillStyle = (cx + row) % 2 === 0 ? stone : base;
      ctx.beginPath();
      ctx.roundRect(cx, ry, step - 4, 10, 3);
      fs(ctx);
    }
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  line(ctx, 0, yStart, w, yStart);
};

const bush = (ctx, x, y, r, color = '#3c6e47', highlight = '#649964') => {
  ctx.fillStyle = color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (const [dx, dy, rr] of [[-0.45, 0.12, 0.62], [0.45, 0.1, 0.62], [0, -0.25, 0.72]]) ctx.arc(x + r * dx, y + r * dy, r * rr, 0, Math.PI * 2);
  fs(ctx);
  arc(ctx, x - r * 0.14, y - r * 0.36, r * 0.34, highlight);
};

const arch = (ctx, cx, bottomY, rx, ry, ribs = 5) => {
  for (const [col, lw, off] of [['#1f3634', 3, 0], ['#89b7b0', 1.1, 3]]) {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.ellipse(cx, bottomY, rx - off, ry - off, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(31,54,52,0.72)';
  ctx.lineWidth = 1.7;
  for (let i = 1; i < ribs; i += 1) {
    const a = Math.PI + (Math.PI * i) / ribs;
    line(ctx, cx + Math.cos(a) * rx, bottomY + Math.sin(a) * ry, cx + Math.cos(a) * rx, bottomY);
  }
};

const bunt = (ctx, x1, y1, x2, y2, count = 7) => {
  const colors = ['#c84334', '#f2c763', '#2e7c7d', '#f5e4c2'];
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) * 0.5, Math.max(y1, y2) + 18, x2, y2);
  ctx.stroke();
  for (let i = 1; i < count; i += 1) {
    const t = i / count;
    const px = x1 + (x2 - x1) * t;
    const py = y1 + (y2 - y1) * t + 4 * t * (1 - t) * 18;
    poly(ctx, [[px - 4, py], [px + 4, py], [px, py + 9]], colors[i % 4]);
  }
};

export const B = { fs, arc, box, poly, grad, line, hatch, halo, sky, water, win, rows, cobble, bush, arch, bunt };
