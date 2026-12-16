// Hand-inked story prop library: 22 objects supporting all 18 Slip Kinds with crisp >=160px fairness delta.

import { INK, resolveTint } from './worldPalette.js';

function paint(ctx, f, s, lw) {
  if (f) {
    ctx.fillStyle = f;
    ctx.fill();
  }
  if (s) {
    ctx.strokeStyle = s;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

const disc = (ctx, x, y, r, f, s = INK, lw = 1.6) => {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  paint(ctx, f, s, lw);
};

const oval = (ctx, x, y, rx, ry, rot, f, s = INK, lw = 1.6) => {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  paint(ctx, f, s, lw);
};

const poly = (ctx, pts, f, s = INK, lw = 1.7) => {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  paint(ctx, f, s, lw);
};

const box = (ctx, x, y, w, h, f, s = INK, lw = 1.7) => {
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  paint(ctx, f, s, lw);
};

const rbox = (ctx, x, y, w, h, r, f, s = INK, lw = 1.7) => {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  paint(ctx, f, s, lw);
};

const seg = (ctx, x1, y1, x2, y2, s = INK, lw = 2) => {
  ctx.strokeStyle = s;
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
};

const glow = (ctx, x, y, r, inner) => {
  const g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, 'rgba(255,220,120,0)');
  disc(ctx, x, y, r, g, null);
};

const txt = (ctx, s, y, sz, col) => {
  ctx.fillStyle = col;
  ctx.font = `800 ${sz}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(s, 0, y);
};

const DRAWERS = {
  awning(ctx, st, col, alt) {
    const n = st.counted ? 5 : 7;
    const sw = 48 / n;
    for (let i = 0; i < n; i += 1) {
      const sx = -24 + i * sw;
      const f = i % 2 === 0 ? col : alt;
      poly(ctx, [[sx + 1, -10], [sx + sw - 1, -10], [sx + sw, 9], [sx, 9]], f, INK, 1.3);
      ctx.beginPath();
      ctx.arc(sx + sw * 0.5, 9, sw * 0.5, 0, Math.PI);
      paint(ctx, f, INK, 1.3);
      if (st.pattern) disc(ctx, sx + sw * 0.5, -1, 2.5, '#f5d066', INK, 0.8);
    }
  },
  clock(ctx, st) {
    disc(ctx, 0, 0, 21, '#c9973b');
    disc(ctx, 0, 0, 18, st.tinted ? '#d2eae4' : '#fdf4dc');
    for (let i = 0; i < 12; i += 1) {
      const a = (i * Math.PI) / 6;
      seg(ctx, Math.cos(a) * 13.5, Math.sin(a) * 13.5, Math.cos(a) * 16.5, Math.sin(a) * 16.5, INK, i % 3 === 0 ? 2 : 1);
    }
    const [hA, mA] = st.clockAlt ? [0.393, Math.PI] : [-2.53, -0.524];
    seg(ctx, -Math.cos(hA) * 3, -Math.sin(hA) * 3, Math.cos(hA) * 10.5, Math.sin(hA) * 10.5, '#24140a', 3.4);
    seg(ctx, -Math.cos(mA) * 3.5, -Math.sin(mA) * 3.5, Math.cos(mA) * 14.5, Math.sin(mA) * 14.5, '#24140a', 2.4);
    disc(ctx, 0, 0, 2.8, '#b93628', INK, 1);
  },
  beacon(ctx, st) {
    const lit = !st.unlit;
    if (lit) glow(ctx, 0, 0, 25, st.tinted ? 'rgba(255,130,168,0.94)' : 'rgba(255,234,138,0.96)');
    box(ctx, -11, -11, 22, 20, lit ? (st.tinted ? '#f0829c' : '#fff0a8') : '#384754');
    seg(ctx, -4, -11, -4, 9, INK, 1.6);
    seg(ctx, 4, -11, 4, 9, INK, 1.6);
    ctx.beginPath();
    ctx.moveTo(-14, -11);
    ctx.quadraticCurveTo(0, -24, 14, -11);
    ctx.closePath();
    paint(ctx, '#7e2d25', INK, 1.8);
    box(ctx, -13, 9, 26, 4, '#332319', null);
  },
  cat(ctx, st) {
    ctx.scale(st.turned ? -1 : 1, 1);
    const fur = st.tinted ? '#34414f' : '#d5843c';
    ctx.strokeStyle = fur;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-10, 10);
    ctx.bezierCurveTo(-20, 8, -20, -4, -12, -3);
    ctx.stroke();
    oval(ctx, -1, 6, 11, 11, 0, fur);
    poly(ctx, [[-4, -9], [-8, -19], [1, -12], [6, -12], [12, -19], [11, -8]], fur);
    disc(ctx, 3, -7, 8.5, fur);
    disc(ctx, 2, -8, 1.8, '#f8e69a', null);
    disc(ctx, 7.5, -8, 1.8, '#f8e69a', null);
    box(ctx, -3, 0, 11, 3.4, '#c43e2f', null);
  },
  vane(ctx, st) {
    seg(ctx, 0, 18, 0, -14, INK, 2.2);
    ctx.scale(st.turned ? -1 : 1, 1);
    const c = st.tinted ? '#58a196' : '#eab84a';
    poly(ctx, [[-18, -3], [12, -3], [12, -7], [20, -1.5], [12, 4], [12, 0], [-18, 0]], c);
    oval(ctx, -2, -11, 7, 5, -0.2, c);
    disc(ctx, 5, -15, 3.6, c);
  },
  transom(ctx, st) {
    const bg = st.tinted ? '#4a264d' : '#1b3838';
    if (!st.shapeAlt) rbox(ctx, -25, -13, 50, 26, [14, 14, 4, 4], bg, '#e7be62', 2.5);
    else poly(ctx, [[-25, 13], [-20, -13], [20, -13], [25, 13]], bg, '#e7be62', 2.5);
    txt(ctx, st.numeralAlt ? (st.altNumeral || '1849') : st.signageAlt ? (st.altSign || '189A') : (st.baseNumeral || '1894'), 1, 17, '#ffe594');
    if (st.numeralAlt) seg(ctx, -16, 9.5, 16, 9.5, '#f2c763', 1.8);
  },
  boat(ctx, st, col) {
    ctx.scale(st.turned ? -1 : 1, 1);
    seg(ctx, -2, 4, -2, -20);
    ctx.beginPath();
    ctx.moveTo(-1, -18);
    ctx.quadraticCurveTo(15, -9, 14, 3);
    ctx.lineTo(-1, 3);
    ctx.closePath();
    paint(ctx, st.tinted ? '#e6a650' : '#f8ecd4', INK, 1.8);
    if (!st.counted) poly(ctx, [[-3, -15], [-16, 2], [-3, 2]], '#f1dec0', INK, 1.5);
    poly(ctx, [[-21, 5], [21, 5], [15, 14], [-16, 14]], col);
    for (const dx of st.counted ? [-8, 8] : [-8, 0, 8]) disc(ctx, dx, 9.5, 2.3, '#fae4a8', null);
  },
  lantern(ctx, st) {
    const lit = !st.unlit;
    if (lit) glow(ctx, 0, 2, 24, st.tinted ? 'rgba(130,232,208,0.8)' : 'rgba(255,218,118,0.88)');
    seg(ctx, 0, -21, 0, -12);
    poly(ctx, [[-10, -10], [0, -17], [10, -10]], '#b98934');
    poly(ctx, [[-8, -10], [8, -10], [6, 10], [-6, 10]], lit ? (st.tinted ? '#8de4d2' : '#ffe48a') : '#46545e');
    box(ctx, -7, 10, 14, 4, '#7c5920');
  },
  moon(ctx, st) {
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0.34 * Math.PI, -0.34 * Math.PI, false);
    ctx.quadraticCurveTo(-9, 0, Math.cos(0.34 * Math.PI) * 16, Math.sin(0.34 * Math.PI) * 16);
    ctx.closePath();
    paint(ctx, st.tinted ? '#f3b7c8' : '#fce39c', INK, 1.7);
    if (st.weatherAlt) {
      for (const [cx, cy, r] of [[-7, 10, 7], [3, 11, 8], [11, 10, 6]]) disc(ctx, cx, cy, r, 'rgba(244,232,208,0.92)', 'rgba(60,46,38,0.45)', 0.9);
    }
  },
  window(ctx, st) {
    const f = !st.unlit ? (st.tinted ? '#9bd8d4' : '#ffdb7e') : '#2a3848';
    if (!st.shapeAlt) {
      rbox(ctx, -14, -17, 28, 30, [14, 14, 2, 2], f, INK, 2);
      seg(ctx, 0, -16, 0, 13, '#3b2416', 2.2);
      seg(ctx, -13, -2, 13, -2, '#3b2416', 2.2);
    } else {
      poly(ctx, [[0, -19], [16, -2], [0, 14], [-16, -2]], f, INK, 2);
      disc(ctx, 0, -2, 6, '#f2a65a', '#3b2416');
    }
    box(ctx, -16, 12, 32, 5, '#9c5234');
    for (const bx of st.counted ? [0] : [-10, 0, 10]) disc(ctx, bx, 10, 4.2, '#e2535c', INK, 1.2);
  },
  sign(ctx, st) {
    seg(ctx, -18, -16, 18, -16);
    seg(ctx, -12, -16, -12, -10);
    seg(ctx, 12, -16, 12, -10);
    rbox(ctx, -21, -10, 42, 24, 5, st.tinted ? '#2b5e68' : '#f4e3bc');
    if (st.swapped) {
      disc(ctx, -5, 2, 6, null, '#b45a1e', 2.6);
      disc(ctx, 5, 2, 6, null, '#b45a1e', 2.6);
    } else txt(ctx, st.signageAlt ? (st.altSign || 'CAKE') : (st.baseSign || 'BAKE'), 2.5, 11, st.tinted ? '#ffefc4' : '#3a1f0e');
  },
  bird(ctx, st) {
    ctx.scale(st.turned ? -1 : 1, 1);
    const c = st.tinted ? '#c94c4c' : '#4a85b0';
    poly(ctx, [[-8, 3], [-20, 9], [-17, 1]], c);
    oval(ctx, -1, 2, 11, 8, -0.15, c);
    oval(ctx, 2, 4, 6.5, 4.5, 0, '#f8e6c1', null);
    disc(ctx, 8, -6, 6, c);
    poly(ctx, [[13, -7], [20, -4.5], [13, -2.5]], '#f2b138');
    disc(ctx, 9.5, -7, 1.5, '#1b1109', null);
  },
  citrusTree(ctx, st) {
    const pot = st.tinted ? '#3f7680' : '#b85a38';
    poly(ctx, [[-10, 6], [10, 6], [8, 20], [-8, 20]], pot);
    box(ctx, -12, 3, 24, 4, pot);
    seg(ctx, 0, 3, 0, -6, '#5c3c22', 3.2);
    const leaf = st.swapped ? '#6b4d7e' : '#356d49';
    for (const [cx, cy, r] of [[-7, -9, 9], [7, -9, 9], [0, -15, 10]]) disc(ctx, cx, cy, r, leaf);
    for (const [fx, fy] of st.counted ? [[-6, -10], [6, -10], [0, -16]] : [[-8, -7], [8, -7], [-4, -15], [5, -14], [0, -8]]) {
      disc(ctx, fx, fy, 3.2, st.swapped ? '#f5c2d4' : '#f49b34', INK, 1.2);
    }
  },
  wateringCan(ctx, st) {
    ctx.scale(st.turned ? -1 : 1, 1);
    const c = st.tinted ? '#4a857e' : '#e0ae49';
    poly(ctx, [[7, 4], [19, -8], [22, -5], [9, 8]], c);
    ctx.strokeStyle = '#9e6f1d';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-8, 1, 8, Math.PI * 0.5, Math.PI * 1.6);
    ctx.stroke();
    rbox(ctx, -10, -7, 20, 20, 4, c);
  },
  chimney(ctx, st) {
    const sx = st.weatherAlt ? -1 : 1;
    for (const [cx, cy, r] of [[4, -11, 5.5], [11, -16, 7.5], [18, -21, 6]]) disc(ctx, cx * sx, cy, r, 'rgba(244,238,226,0.85)', 'rgba(54,42,34,0.5)', 1.1);
    box(ctx, -13, 0, 26, 18, st.tinted ? '#5c6670' : '#9c4c38');
    for (const px of st.counted ? [0] : [-9, 0, 9]) box(ctx, px - 3, -11, 6, 11, '#cf7f55');
  },
  banner(ctx, st, col) {
    poly(ctx, [[-16, -14], [16, -14], [16, 12], [0, 20], [-16, 12]], col);
    if (st.pattern) poly(ctx, [[0, -8], [9, 2], [0, 12], [-9, 2]], '#f6d26d');
    else {
      box(ctx, -15, -5, 30, 5, '#f6d26d', null);
      box(ctx, -15, 4, 30, 5, '#f6d26d', null);
    }
  },
  books(ctx, st) {
    const pal = st.tinted ? ['#3a7680', '#7e487a', '#c9973b', '#3d6952'] : ['#9d352a', '#2c5c7a', '#48704a', '#b87f2d'];
    for (let i = 0; i < (st.counted ? 3 : 4); i += 1) {
      const by = 13 - i * 8;
      rbox(ctx, -16 + (i % 2) * 2, by - 7, 31, 7.5, 2, pal[i]);
      box(ctx, -11 + (i % 2) * 2, by - 5.5, 4, 4.5, '#f5d276', null);
    }
    if (st.swapped) disc(ctx, 0, -14, 6.2, '#e8bd58');
  },
  fountain(ctx, st) {
    oval(ctx, 0, 10, 21, 8.5, 0, '#bfb49f');
    oval(ctx, 0, 9, 17, 6, 0, st.tinted ? '#3f8a7c' : '#467fa3', null);
    if (!st.unlit) {
      ctx.strokeStyle = '#e2f7fc';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (const [cx, cy, ex, ey] of st.counted ? [[0, -19, 0, -18]] : [[0, -19, 0, -18], [-11, -17, -14, 7], [11, -17, 14, 7]]) {
        ctx.moveTo(0, 7);
        ctx.quadraticCurveTo(cx, cy, ex, ey);
      }
      ctx.stroke();
      for (const [dx, dy] of st.counted ? [[0, -18]] : [[0, -18], [-11, -7], [11, -7], [-14, 4], [14, 4]]) disc(ctx, dx, dy, 2.8, '#f0fcff', '#4b8da6', 0.9);
    }
    for (const [kx, ky] of st.counted ? [[0, 9]] : [[-8, 8], [0, 11], [8, 8]]) oval(ctx, kx, ky, 4.4, 2.2, 0.2, '#f48636', INK, 0.8);
  },
  barrel(ctx, st) {
    oval(ctx, 0, 0, 14, 18, 0, st.tinted ? '#586e75' : '#9c6334');
    for (const hy of st.counted ? [-6, 6] : [-9, 0, 9]) seg(ctx, -13, hy, 13, hy, '#2d2926', 2.8);
  },
  wheel(ctx, st) {
    disc(ctx, 0, 0, 15, null, st.tinted ? '#55968d' : '#d6a23e', 3.4);
    disc(ctx, 0, 0, 17, null, INK, 1.4);
    const sp = st.counted ? 4 : 8;
    for (let i = 0; i < sp; i += 1) {
      const a = (Math.PI * 2 * i) / sp + (st.turned ? 0.35 : 0);
      seg(ctx, 0, 0, Math.cos(a) * 19, Math.sin(a) * 19, '#6c421c', 2.4);
    }
    disc(ctx, 0, 0, 4.5, '#f2c864');
  },
  flowerpot(ctx, st) {
    poly(ctx, [[-11, 4], [11, 4], [8, 18], [-8, 18]], st.tinted ? '#3f6e8c' : '#b85c3a');
    oval(ctx, -6, 0, 7, 4, -0.5, '#3f7848');
    oval(ctx, 6, 0, 7, 4, 0.5, '#3f7848');
    for (const [bx, by] of st.counted ? [[-6, -7], [6, -7]] : [[-9, -7], [0, -12], [9, -7]]) disc(ctx, bx, by, 5.2, st.swapped ? '#f2c744' : '#e05b73');
  },
  kite(ctx, st, col) {
    poly(ctx, [[0, 12], [18, 19], [12, 8]], '#e7be58', INK, 1.4);
    if (st.shapeAlt) disc(ctx, -2, -2, 13.5, col);
    else poly(ctx, [[-2, -18], [13, -2], [-2, 14], [-17, -2]], col);
    disc(ctx, 3, -4, 5.2, '#f8df92', INK, 1.2);
  },
};

export function drawStoryProp(ctx, propType, state) {
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const col = resolveTint(state.color || 'crimson', state.tinted);
  const alt = state.tinted ? '#f3dfa8' : '#fdf4dc';
  (DRAWERS[propType] || DRAWERS.kite)(ctx, state, col, alt);
  ctx.restore();
}
