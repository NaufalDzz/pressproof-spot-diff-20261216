import { createSurfaceTextures, makeCanvasTex } from './surfaceTextures.js';

function drawTiles(c, s, base, shade, hi) {
  c.fillStyle = shade;
  c.fillRect(0, 0, s, s);
  const step = s / 8;
  for (let r = 0; r <= 8; r += 1) {
    const ox = (r % 2) * step * 0.5;
    for (let col = -1; col <= 8; col += 1) {
      c.fillStyle = (r + col) % 3 === 0 ? hi : base;
      c.beginPath();
      c.arc(col * step + ox + step * 0.5, r * step, step * 0.52, 0, Math.PI);
      c.fill();
      c.strokeStyle = shade;
      c.lineWidth = 2;
      c.stroke();
    }
  }
}

function drawHalfTimber(c, s, lit) {
  c.fillStyle = '#f2e5cb';
  c.fillRect(0, 0, s, s);
  c.fillStyle = '#5a3b25';
  for (const r of [[0, 0, s, 14], [0, s * 0.48, s, 12], [0, s - 14, s, 14], [0, 0, 14, s], [s - 14, 0, 14, s], [s * 0.47, 0, 12, s]]) {
    c.fillRect(r[0], r[1], r[2], r[3]);
  }
  for (const [wx, wy] of [[30, 32], [s * 0.58, 32], [30, s * 0.6], [s * 0.58, s * 0.6]]) {
    c.fillStyle = '#472c1a';
    c.fillRect(wx - 4, wy - 4, 48, 52);
    c.fillStyle = lit ? '#ffcb62' : '#4a657a';
    c.fillRect(wx, wy, 40, 44);
    c.fillStyle = lit ? '#fff5c8' : '#7ea0b8';
    c.fillRect(wx + 4, wy + 4, 14, 16);
    c.fillStyle = '#472c1a';
    c.fillRect(wx + 18, wy, 4, 44);
    c.fillRect(wx, wy + 20, 40, 4);
  }
}

function drawStripes(c, s, c1, c2) {
  const w = s / 8;
  for (let i = 0; i < 8; i += 1) {
    c.fillStyle = i % 2 === 0 ? c1 : c2;
    c.fillRect(i * w, 0, w, s);
  }
  c.fillStyle = 'rgba(40,22,10,0.14)';
  c.fillRect(0, s - 18, s, 18);
}

function drawClockFace(c, s) {
  const h = s / 2;
  c.fillStyle = '#fbf4e2';
  c.beginPath();
  c.arc(h, h, h - 8, 0, Math.PI * 2);
  c.fill();
  c.lineWidth = 12;
  c.strokeStyle = '#b98934';
  c.stroke();
  c.strokeStyle = '#2d2016';
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    const r0 = h * (i % 3 === 0 ? 0.64 : 0.74);
    c.lineWidth = i % 3 === 0 ? 7 : 4;
    c.beginPath();
    c.moveTo(h + Math.cos(a) * r0, h + Math.sin(a) * r0);
    c.lineTo(h + Math.cos(a) * h * 0.86, h + Math.sin(a) * h * 0.86);
    c.stroke();
  }
}

export function createCraftTextures() {
  return {
    ...createSurfaceTextures(),
    roofTerracotta: makeCanvasTex(256, (c, s) => drawTiles(c, s, '#c45238', '#8c311e', '#da6a4d'), 2),
    roofSlate: makeCanvasTex(256, (c, s) => drawTiles(c, s, '#516375', '#344250', '#697d91'), 2),
    roofCopper: makeCanvasTex(256, (c, s) => drawTiles(c, s, '#4c9180', '#2e6357', '#67ad9b'), 2),
    roofOchre: makeCanvasTex(256, (c, s) => drawTiles(c, s, '#cf8b36', '#945d1c', '#e2a350'), 2),
    plasterDay: makeCanvasTex(256, (c, s) => drawHalfTimber(c, s, false), 1),
    plasterDusk: makeCanvasTex(256, (c, s) => drawHalfTimber(c, s, true), 1),
    stripesCrimson: makeCanvasTex(128, (c, s) => drawStripes(c, s, '#c63b30', '#fbf2e0'), 1),
    stripesCobalt: makeCanvasTex(128, (c, s) => drawStripes(c, s, '#2b5f8f', '#fbf2e0'), 1),
    stripesEmerald: makeCanvasTex(128, (c, s) => drawStripes(c, s, '#2e7d5b', '#f8e6b8'), 1),
    stripesAlt: makeCanvasTex(128, (c, s) => drawStripes(c, s, '#d88c1e', '#26466d'), 1),
    clockFace: makeCanvasTex(256, drawClockFace, 1),
  };
}
