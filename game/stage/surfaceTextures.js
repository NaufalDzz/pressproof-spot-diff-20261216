import * as THREE from '../vendor/three.module.min.js';

export function makeCanvasTex(size, drawFn, repeat = 1) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  drawFn(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 4;
  return t;
}

function drawCobble(c, s) {
  const h = s / 2;
  c.fillStyle = '#c5b496';
  c.fillRect(0, 0, s, s);
  const tones = ['#e2d5bc', '#cbbaa0', '#d8c8ab', '#bfa98a', '#eadec8'];
  for (let ring = 10; ring >= 2; ring -= 1) {
    const r = (ring / 10.6) * h;
    const n = ring * 10;
    for (let i = 0; i < n; i += 1) {
      const a0 = (i / n) * Math.PI * 2;
      const a1 = ((i + 0.86) / n) * Math.PI * 2;
      c.beginPath();
      c.arc(h, h, r, a0, a1);
      c.arc(h, h, r - h / 11.4, a1, a0, true);
      c.closePath();
      c.fillStyle = tones[(ring * 7 + i * 3) % 5];
      c.fill();
      c.strokeStyle = '#978367';
      c.lineWidth = 1.5;
      c.stroke();
    }
  }
  c.fillStyle = '#d4b47c';
  c.beginPath();
  c.arc(h, h, h * 0.17, 0, Math.PI * 2);
  c.fill();
}

function drawStone(c, s) {
  c.fillStyle = '#b9a68a';
  c.fillRect(0, 0, s, s);
  const w = s / 6;
  const h = s / 10;
  const shades = ['#e4d5ba', '#d9c7a7', '#ecdec4', '#d2be9c'];
  for (let r = 0; r < 10; r += 1) {
    for (let col = -1; col <= 6; col += 1) {
      c.fillStyle = shades[(r * 5 + col + 8) % 4];
      c.fillRect(col * w + (r % 2) * w * 0.45 + 2, r * h + 2, w - 4, h - 4);
    }
    c.fillStyle = '#c2ae8c';
    c.fillRect(0, r * h + 2, 16, h - 4);
    c.fillRect(s - 16, r * h + 2, 16, h - 4);
  }
  c.fillStyle = '#5c3b22';
  c.beginPath();
  c.arc(s / 2, s - 44, 24, Math.PI, 0);
  c.lineTo(s / 2 + 24, s);
  c.lineTo(s / 2 - 24, s);
  c.fill();
  c.strokeStyle = '#9e8868';
  c.lineWidth = 5;
  c.stroke();
}

export function createSurfaceTextures() {
  return {
    cobble: makeCanvasTex(512, drawCobble, 1),
    stoneMasonry: makeCanvasTex(256, drawStone, 1),
    meadow: makeCanvasTex(256, (c, s) => {
      c.fillStyle = '#7ea855';
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 140; i += 1) {
        c.fillStyle = i % 2 === 0 ? '#6d9645' : '#96be6a';
        c.fillRect((i * 43) % s, (i * 67) % s, 10, 4);
      }
    }, 2),
    snow: makeCanvasTex(256, (c, s) => {
      c.fillStyle = '#eef4fa';
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 80; i += 1) {
        c.fillStyle = i % 2 === 0 ? '#dce8f5' : '#fff';
        c.beginPath();
        c.arc((i * 53) % s, (i * 71) % s, 12, 0, Math.PI * 2);
        c.fill();
      }
    }, 2),
    water: makeCanvasTex(256, (c, s) => {
      c.fillStyle = '#2d84a4';
      c.fillRect(0, 0, s, s);
      c.strokeStyle = 'rgba(225,250,255,0.48)';
      c.lineWidth = 3;
      for (let y = 16; y < s; y += 24) {
        c.beginPath();
        for (let x = 0; x <= s; x += 16) c.lineTo(x, y + Math.sin((x / s) * Math.PI * 4 + y) * 4);
        c.stroke();
      }
    }, 2),
    walnut: makeCanvasTex(256, (c, s) => {
      c.fillStyle = '#6c4124';
      c.fillRect(0, 0, s, s);
      for (let y = 0; y < s; y += 6) {
        c.fillStyle = y % 12 === 0 ? 'rgba(42,22,10,0.25)' : 'rgba(170,114,62,0.14)';
        c.fillRect(0, y, s, 4);
      }
    }, 2),
    brick: makeCanvasTex(256, (c, s) => {
      c.fillStyle = '#d7cab5';
      c.fillRect(0, 0, s, s);
      const w = s / 6;
      const h = s / 10;
      for (let r = 0; r < 10; r += 1) {
        for (let col = -1; col <= 6; col += 1) {
          c.fillStyle = (r + col) % 3 === 0 ? '#b75d42' : '#c66d4f';
          c.fillRect(col * w + (r % 2) * w * 0.5 + 2, r * h + 2, w - 4, h - 4);
        }
      }
    }, 2),
  };
}
