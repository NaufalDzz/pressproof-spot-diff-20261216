import * as THREE from '../vendor/three.module.min.js';

const cache = new Map();
const H = Math.PI;
const S = Math.sin;
const C = Math.cos;

function mk(k, sz, fn, rep = 1) {
  if (cache.has(k)) return cache.get(k);
  const c = document.createElement('canvas');
  c.width = c.height = sz;
  fn(c.getContext('2d'), sz);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (rep > 1) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rep, rep);
  }
  t.anisotropy = 4;
  cache.set(k, t);
  return t;
}

function ln(x, a, b, c, d, col, lw) {
  Object.assign(x, { strokeStyle: col, lineWidth: lw });
  x.beginPath();
  x.moveTo(a, b);
  x.lineTo(c, d);
  x.stroke();
}

function fl(x, col, st = 1) {
  x.fillStyle = col;
  x.fill();
  if (st) x.stroke();
}

function bg(x, col, s) {
  x.fillStyle = col;
  x.fillRect(0, 0, s, s);
}

export const createCuttingMatTexture = (sun = false) => mk(sun ? 'ms' : 'md', 512, (x, s) => {
  const g = x.createRadialGradient(256, 230, 30, 256, 256, 348);
  g.addColorStop(0, sun ? '#6a9680' : '#66ab99');
  g.addColorStop(1, sun ? '#426e64' : '#3d7d6e');
  bg(x, g, s);
  for (const [st, lw, a] of [[16, 1, 0.17], [64, 2, 0.36]]) for (let i = 0; i <= s; i += st) {
    ln(x, i, 0, i, s, `rgba(250,253,245,${a})`, lw);
    ln(x, 0, i, s, i, `rgba(250,253,245,${a})`, lw);
  }
}, 3);

export const createCobblestoneQuayTexture = (b = '#e8d9bc', st = '#d3c09c') => mk(`cb-${b}-${st}`, 256, (x, s) => {
  bg(x, b, s);
  Object.assign(x, { strokeStyle: 'rgba(88,65,40,0.32)', lineWidth: 1.4 });
  for (let r = 0; r < 14; r++) for (let c = -1; c < 11; c++) {
    x.beginPath();
    x.roundRect(c * 24 + (r % 2) * 12 + 1.5, (r * s) / 14 + 1.5, 21, 14.5, 3.5);
    fl(x, (r + c) % 3 === 0 ? '#f2e6ce' : (r * 3 + c) % 4 === 0 ? '#c8b38c' : st);
  }
}, 5);

export const createMasonryWallTexture = (b = '#f8ecd4', sh = '#e7d5b4') => mk(`ms-${b}-${sh}`, 256, (x, s) => {
  bg(x, b, s);
  for (let r = 0; r < 8; r++) {
    ln(x, 0, r * 32, s, r * 32, 'rgba(116,92,62,0.26)', 2);
    for (let c = 0; c < 4; c++) {
      const bx = c * 64 + (r % 2) * 32;
      if ((r + c) % 3 === 0) {
        x.fillStyle = sh;
        x.fillRect(bx + 2, r * 32 + 2, 60, 28);
      }
      ln(x, bx, r * 32, bx, r * 32 + 32, 'rgba(116,92,62,0.26)', 2);
    }
  }
});

export const createTimberWallTexture = (b = '#ffe6aa', bm = '#8d5b34') => mk(`tm-${b}-${bm}`, 256, (x, s) => {
  bg(x, b, s);
  x.fillStyle = 'rgba(196,172,136,0.45)';
  x.fillRect(0, 212, s, 44);
  Object.assign(x, { strokeStyle: bm, lineWidth: 12 });
  x.strokeRect(6, 6, 244, 244);
  for (const q of [[0, 12, 256, 12, 12], [0, 212, 256, 212, 7], [14, 14, 62, 76, 5], [242, 14, 194, 76, 5]]) ln(x, q[0], q[1], q[2], q[3], bm, q[4]);
});

export const createRoofTileTexture = (b = '#c95335', sh = '#a83c22') => mk(`rf-${b}-${sh}`, 256, (x, s) => {
  bg(x, b, s);
  Object.assign(x, { strokeStyle: 'rgba(42,18,10,0.3)', lineWidth: 1.5 });
  for (let r = 0; r < 10; r++) for (let c = -1; c < 9; c++) {
    x.beginPath();
    x.arc(c * 32 + (r % 2) * 16 + 16, r * 25.6 + 16, 15, 0, H);
    fl(x, (c + r) % 2 ? sh : b);
  }
}, 2);

export const createStripedAwningTexture = (a = '#cf2e2a', b = '#fff9ec') => mk(`aw-${a}-${b}`, 256, (x, s) => {
  for (let i = 0; i < 8; i++) {
    x.fillStyle = i % 2 ? b : a;
    x.fillRect(i * 32, 0, 33, s);
  }
  x.fillStyle = 'rgba(35,18,8,0.18)';
  x.fillRect(0, 234, s, 22);
});

export const createClockFaceTexture = (hr = 10, min = 10, col = '#fffcf2', acc = '#1e1915') => mk(`ck-${hr}-${min}-${col}-${acc}`, 256, (x, s) => {
  bg(x, '#c89738', s);
  Object.assign(x, { lineWidth: 14, strokeStyle: '#3b2414' });
  x.beginPath();
  x.arc(128, 128, 118, 0, H * 2);
  fl(x, col);
  for (let i = 0; i < 12; i++) {
    const a = (i * H) / 6;
    const r = i % 3 ? 94 : 84;
    ln(x, 128 + S(a) * r, 128 - C(a) * r, 128 + S(a) * 110, 128 - C(a) * 110, '#24170f', i % 3 ? 5 : 9);
  }
  x.lineCap = 'round';
  for (const [a, l, c, lw] of [[(((hr % 12) + min / 60) / 12) * H * 2, 60, acc, 18], [(min / 60) * H * 2, 86, '#1b1410', 13]]) ln(x, 128, 128, 128 + S(a) * l, 128 - C(a) * l, c, lw);
  x.beginPath();
  x.arc(128, 128, 12, 0, H * 2);
  fl(x, '#d49d35', 0);
});

export const createCanalWaterTexture = (top = '#2ec4ce', deep = '#168ea6') => mk(`wt-${top}-${deep}`, 256, (x, s) => {
  const g = x.createLinearGradient(0, 0, s, s);
  g.addColorStop(0, top);
  g.addColorStop(1, deep);
  bg(x, g, s);
  Object.assign(x, { strokeStyle: 'rgba(235,255,255,0.5)', lineWidth: 3 });
  for (let y = 16; y < s; y += 24) {
    x.beginPath();
    for (let i = 0; i <= s; i += 16) x[i ? 'lineTo' : 'moveTo'](i, y + S((i / s) * H * 4 + y) * 3.8);
    x.stroke();
  }
}, 2);

export const createOakRimTexture = () => mk('oak', 256, (x, s) => {
  bg(x, '#bd864c', s);
  for (let i = 0; i < 32; i++) ln(x, 0, i * 8, s, i * 8 + (i % 2 ? 3 : -3), i % 2 ? 'rgba(248,212,158,0.22)' : 'rgba(92,54,22,0.26)', 2 + (i % 3));
});
