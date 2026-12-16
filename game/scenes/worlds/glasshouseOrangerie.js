// World 4 (Shot 2 Hero): Glasshouse Botanical Orangerie — luminous moonlit emerald Victorian conservatory.

import { B, makeWorld } from '../inkBrush.js';
import { getMoodPalette, INK } from '../worldPalette.js';

const ANCHORS = [
  [108, 62, 'moon', 'conservatory moon', { heroPriority: 8 }], [300, 58, 'vane', 'cupola finial'], [492, 66, 'bird', 'night songbird', 'cobalt'],
  [132, 158, 'lantern', 'west gaslamp', { heroPriority: 7 }],
  ['transom-year', 300, 152, 'transom', 'arched year transom', { heroPriority: 10, preferKind: 'NUMERAL', meta: { baseNumeral: '1894', altNumeral: '1849', numeralText: '1894 → 1849' } }, 30],
  [468, 158, 'lantern', 'east gaslamp', { heroPriority: 6 }], [74, 248, 'window', 'clerestory pane', { heroPriority: 8 }],
  [186, 248, 'bird', 'trellis bluebird', { color: 'cobalt', heroPriority: 8 }], [300, 248, 'clock', 'botanical clock', { meta: { clockText: '3:45' } }],
  [416, 248, 'banner', 'society crest', { color: 'sage', heroPriority: 7 }], [526, 248, 'window', 'conservatory arch'],
  [108, 356, 'citrusTree', 'west orange tree', { meta: { countText: '5 → 3 oranges' } }], [214, 352, 'sign', 'specimen plaque', ['FLORA', 'FERNS']],
  [320, 362, 'fountain', 'central koi basin', { meta: { countText: '3 → 1 jets' } }],
  [492, 356, 'citrusTree', 'east citrus tree', { heroPriority: 8, meta: { countText: '5 → 3 oranges' } }],
  [144, 454, 'wateringCan', 'brass watering can', { heroPriority: 7 }], [300, 458, 'flowerpot', 'orchid marble urn', { heroPriority: 8 }],
  [446, 454, 'cat', 'conservatory cat', { heroPriority: 7 }],
];

function drawPalm(ctx, ox, oy, dir) {
  ctx.strokeStyle = '#183d2e';
  ctx.lineWidth = 2.2;
  for (const ang of [-0.55, -0.25, 0.08, 0.35]) {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(dir, 1);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(36, -18, 72, -4);
    ctx.stroke();
    ctx.fillStyle = '#2b6b4c';
    for (let i = 1; i <= 5; i += 1) {
      ctx.beginPath();
      ctx.ellipse(i * 12, -6 + i * 0.6, 8, 2.8, 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawGlasshouseBackdrop(ctx, mood, seed) {
  const sky = getMoodPalette(mood === 'daylight' ? 'morning' : mood);
  B.sky(ctx, 600, 386, sky, seed);
  const dg = ctx.createRadialGradient(300, 250, 24, 300, 260, 292);
  dg.addColorStop(0, sky.isNight ? 'rgba(98,208,184,.38)' : 'rgba(214,244,236,.42)');
  dg.addColorStop(0.65, sky.isNight ? 'rgba(26,98,96,.4)' : 'rgba(138,194,186,.3)');
  dg.addColorStop(1, sky.isNight ? 'rgba(10,44,50,.56)' : 'rgba(96,152,150,.26)');
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.moveTo(22, 392);
  ctx.lineTo(22, 224);
  ctx.bezierCurveTo(22, 80, 170, 54, 300, 54);
  ctx.bezierCurveTo(430, 54, 578, 80, 578, 224);
  ctx.lineTo(578, 392);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.strokeStyle = 'rgba(0,0,0,0)';
  B.poly(ctx, [[86, 62], [148, 62], [44, 388], [0, 388]], 'rgba(212,250,242,.08)');
  B.poly(ctx, [[418, 64], [462, 64], [356, 388], [318, 388]], 'rgba(212,250,242,.07)');
  ctx.restore();

  ctx.strokeStyle = 'rgba(154,220,206,.28)';
  ctx.lineWidth = 1.2;
  for (let i = 1; i < 12; i += 1) {
    const a = Math.PI + (Math.PI * i) / 12;
    B.line(ctx, 300, 212, 300 + Math.cos(a) * 270, 212 + Math.sin(a) * 155);
  }
  for (const [rx, ry, ribs] of [[276, 328, 9], [196, 268, 7], [108, 184, 5]]) B.arch(ctx, 300, 390, rx, ry, ribs);

  ctx.strokeStyle = '#1d3432';
  ctx.lineWidth = 4;
  B.line(ctx, 24, 212, 576, 212);
  B.line(ctx, 24, 316, 576, 316);
  ctx.strokeStyle = '#2d6e4c';
  ctx.lineWidth = 2.2;
  for (let gx = 46; gx <= 540; gx += 62) {
    ctx.beginPath();
    ctx.moveTo(gx, 212);
    ctx.quadraticCurveTo(gx + 31, 229, gx + 62, 212);
    ctx.stroke();
  }

  for (const lx of [132, 468]) {
    B.halo(ctx, lx, 178, 130, 'rgba(255,218,118,.32)');
    const cone = ctx.createLinearGradient(lx, 170, lx, 440);
    cone.addColorStop(0, 'rgba(255,224,132,.2)');
    cone.addColorStop(1, 'rgba(255,224,132,0)');
    ctx.strokeStyle = 'rgba(0,0,0,0)';
    B.poly(ctx, [[lx - 14, 172], [lx + 14, 172], [lx + 72, 435], [lx - 72, 435]], cone);
  }
  B.halo(ctx, 300, 290, 145, 'rgba(255,222,134,.22)');

  for (const [ox, oy, dir] of [[16, 344, 1], [584, 344, -1], [4, 212, 1], [596, 212, -1], [8, 134, 1], [592, 134, -1]]) drawPalm(ctx, ox, oy, dir);
  for (const [fx, fy, fr] of [[18, 288, 36], [582, 288, 36], [54, 336, 44], [164, 322, 36], [256, 338, 28], [386, 336, 28], [438, 322, 36], [546, 336, 44]]) {
    B.bush(ctx, fx, fy, fr, '#1f543e', '#418c64');
  }
  ctx.lineWidth = 1;
  for (const [bx, by] of [[42, 320], [68, 336], [156, 308], [446, 310], [534, 328], [562, 316]]) B.arc(ctx, bx, by, 4.2, '#eb7c90', INK);

  B.grad(ctx, 0, 386, 600, 134, '#294745', '#112222');
  const yRows = [386, 404, 426, 453, 484, 520];
  ctx.strokeStyle = 'rgba(18,32,30,.65)';
  ctx.lineWidth = 1.1;
  for (let r = 0; r < 5; r += 1) {
    const [y0, y1] = [yRows[r], yRows[r + 1]];
    const [t0, t1] = [(y0 - 256) / 264, (y1 - 256) / 264];
    for (let c = -6; c < 6; c += 1) {
      const [bx0, bx1] = [c * 86, (c + 1) * 86];
      B.poly(ctx, [[300 + bx0 * t0, y0], [300 + bx1 * t0, y0], [300 + bx1 * t1, y1], [300 + bx0 * t1, y1]], (r + c + 12) % 2 === 0 ? 'rgba(236,224,194,.34)' : 'rgba(16,42,41,.56)');
    }
  }
  ctx.strokeStyle = '#d4b46c';
  ctx.lineWidth = 1.8;
  B.line(ctx, 256, 386, 214, 520);
  B.line(ctx, 344, 386, 386, 520);
  B.halo(ctx, 136, 438, 72, 'rgba(255,214,122,.18)');
  B.halo(ctx, 464, 438, 72, 'rgba(255,214,122,.18)');
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  B.box(ctx, 0, 380, 600, 10, '#c8ba9e');
}

export const glasshouseOrangerieWorld = makeWorld('glasshouse-orangerie', 'Glasshouse Botanical Orangerie', 'Kew Moon Conservatory', ANCHORS, drawGlasshouseBackdrop);
