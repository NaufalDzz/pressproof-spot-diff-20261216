// World 1 (Cover Hero): Lantern Pier & Harbor Bakery — hand-inked 1890s storybook dusk waterfront.

import { B, makeWorld } from '../inkBrush.js';
import { getMoodPalette, INK } from '../worldPalette.js';

const ANCHORS = [
  [76, 60, 'moon', 'harbor moon'], [150, 58, 'bird', 'harbor gull', { color: 'cobalt', heroPriority: 6 }],
  ['vane-spire', 442, 72, 'vane', 'bakery weathervane', { heroPriority: 10, preferKind: 'TURNED' }],
  [534, 82, 'chimney', 'chandlery chimney', { heroPriority: 5 }],
  ['beacon', 76, 158, 'beacon', 'lighthouse lamp', { heroPriority: 10, preferKind: 'TINTED', meta: { colorName: 'rose' } }, 28],
  [202, 174, 'window', 'sailmaker dormer'],
  ['clock-gable', 316, 168, 'clock', 'harbor clock', { heroPriority: 9, preferKind: 'CLOCK', meta: { clockText: '3:45' } }],
  [436, 174, 'banner', 'guild pennant', { color: 'crimson', heroPriority: 7 }],
  [536, 188, 'transom', 'wharf date plaque', ['1892', '1864']],
  [142, 268, 'lantern', 'walkway lantern'], [244, 266, 'sign', 'bakery shingle', ['BAKE', 'CAKE']],
  ['awning-bakery', 356, 278, 'awning', 'bakery awning stripes', { color: 'crimson', heroPriority: 10, preferKind: 'COUNTED', meta: { countText: '7 → 5' } }, 30],
  [468, 278, 'window', 'apothecary window'], [96, 360, 'barrel', 'quay salt cask', { meta: { countText: '3 → 2 hoops' } }],
  ['cat-pier', 214, 364, 'cat', 'pier tabby cat', { heroPriority: 9, preferKind: 'OMITTED' }],
  [344, 366, 'flowerpot', 'steps flower urn', { heroPriority: 6 }], [478, 364, 'lantern', 'mooring post lantern', { heroPriority: 6 }],
  [158, 458, 'boat', 'moored harbor dory', 'teal'],
  ['dory-east', 422, 460, 'boat', 'fishing skiff', { color: 'ochre', heroPriority: 8 }],
];

function drawHarborBackdrop(ctx, mood, seed) {
  const sky = getMoodPalette(mood);
  B.sky(ctx, 600, 396, sky, seed);
  B.halo(ctx, 290, 305, 240, sky.ambientGlow);

  // Dotted nautical constellation, shooting comet & warm sunset horizon glow.
  ctx.strokeStyle = 'rgba(255,238,184,.36)';
  ctx.lineWidth = 1.1;
  ctx.setLineDash([3, 3]);
  const stars = [[224, 34], [252, 50], [286, 26], [326, 44], [358, 28]];
  ctx.beginPath();
  stars.forEach(([sx, sy], i) => (i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy)));
  ctx.stroke();
  ctx.setLineDash([]);
  for (const [sx, sy] of stars) B.arc(ctx, sx, sy, 2, '#fff5cc');
  B.grad(ctx, 0, 224, 600, 120, 'rgba(255,176,102,0)', 'rgba(255,176,102,.32)');
  B.halo(ctx, 76, 158, 72, 'rgba(255,222,126,.34)');

  const beam = ctx.createLinearGradient(86, 152, 430, 74);
  beam.addColorStop(0, 'rgba(255,236,154,.34)');
  beam.addColorStop(0.55, 'rgba(255,224,134,.11)');
  beam.addColorStop(1, 'rgba(255,224,134,0)');
  ctx.strokeStyle = 'rgba(0,0,0,0)';
  B.poly(ctx, [[86, 154], [445, 58], [462, 126]], beam);

  ctx.fillStyle = sky.isNight ? '#273a54' : '#58728a';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 336);
  ctx.quadraticCurveTo(96, 274, 198, 316);
  ctx.quadraticCurveTo(324, 262, 444, 308);
  ctx.quadraticCurveTo(540, 276, 600, 310);
  ctx.lineTo(600, 395);
  ctx.lineTo(0, 395);
  ctx.closePath();
  B.fs(ctx);

  B.water(ctx, 392, 600, 520, sky, seed);

  // Four distinct waterfront silhouettes: stepped gable, bell-gable bakery, mansard chandler, hoist warehouse.
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  for (const [x, y, w, h, c1, c2] of [
    [154, 166, 98, 204, '#e3be92', '#b98d62'],
    [248, 152, 142, 218, '#f6dfb2', '#d2b17c'],
    [386, 162, 108, 208, '#d4aa8c', '#ac7e64'],
    [490, 174, 98, 196, '#dfb98e', '#b68c60'],
  ]) {
    B.grad(ctx, x, y, w, h, c1, c2);
    ctx.strokeRect(x, y, w, h);
  }
  B.hatch(ctx, 250, 154, 18, 214, 8, 0.14);
  B.poly(ctx, [[150, 166], [150, 152], [166, 152], [166, 138], [182, 138], [182, 124], [224, 124], [224, 138], [240, 138], [240, 152], [254, 152], [254, 166]], '#435870');
  ctx.fillStyle = '#923d2e';
  ctx.beginPath();
  ctx.moveTo(240, 154);
  ctx.quadraticCurveTo(266, 144, 282, 120);
  ctx.quadraticCurveTo(319, 98, 356, 120);
  ctx.quadraticCurveTo(372, 144, 398, 154);
  ctx.closePath();
  B.fs(ctx);
  B.poly(ctx, [[380, 164], [396, 118], [484, 118], [500, 164]], '#365b55');
  B.poly(ctx, [[484, 176], [539, 134], [594, 176]], '#7c3f34');

  ctx.strokeStyle = '#523622';
  ctx.lineWidth = 2.6;
  for (const [a, b, c, d] of [[156, 256, 250, 256], [202, 168, 202, 368], [539, 144, 578, 144], [572, 144, 572, 166]]) B.line(ctx, a, b, c, d);
  ctx.strokeStyle = '#d9b565';
  ctx.lineWidth = 1.5;
  B.line(ctx, 396, 118, 484, 118);

  for (const [wx, wy, ww, wh, ar] of [
    [166, 212, 22, 30, 1], [216, 212, 22, 28, 0], [266, 214, 24, 32, 1],
    [352, 214, 24, 32, 1], [404, 212, 22, 28, 0], [512, 240, 22, 28, 1], [548, 240, 22, 28, 0],
  ]) B.win(ctx, wx, wy, ww, wh, Boolean(ar), sky.windowGlow);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  for (const [sx, sy] of [[256, 214], [292, 214], [342, 214], [378, 214], [396, 212], [428, 212]]) B.box(ctx, sx, sy, 7, 28, '#365b55');
  for (let qy = 160; qy < 362; qy += 18) {
    B.box(ctx, 249, qy, 8, 9, '#d6b684');
    B.box(ctx, 579, qy + 14, 8, 9, '#be9568');
  }

  ctx.strokeStyle = '#2c231e';
  ctx.lineWidth = 1.6;
  B.line(ctx, 258, 246, 382, 246);
  for (let rx = 262; rx <= 380; rx += 10) B.line(ctx, rx, 246, rx, 254);

  // Bakery bread display door & chandler doorway.
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  for (const [dx, dw, dh, dc] of [[298, 32, 56, '#5e321e'], [426, 30, 52, '#384e4a']]) {
    ctx.fillStyle = dc;
    ctx.beginPath();
    ctx.roundRect(dx, 370 - dh, dw, dh, [15, 15, 0, 0]);
    B.fs(ctx);
  }
  ctx.fillStyle = '#ffe596';
  ctx.beginPath();
  ctx.roundRect(303, 320, 22, 24, [10, 10, 2, 2]);
  B.fs(ctx);
  for (const [lx, ly] of [[309, 340], [319, 340], [314, 333]]) {
    ctx.fillStyle = '#c87c34';
    ctx.beginPath();
    ctx.ellipse(lx, ly, 4.5, 2.8, 0, 0, Math.PI * 2);
    B.fs(ctx);
  }

  B.bunt(ctx, 106, 184, 198, 152, 6);
  B.bunt(ctx, 392, 154, 492, 170, 6);

  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  const lh = ctx.createLinearGradient(42, 0, 110, 0);
  lh.addColorStop(0, '#fcf2dc');
  lh.addColorStop(0.55, '#ead8b8');
  lh.addColorStop(1, '#a8906b');
  B.poly(ctx, [[42, 368], [56, 174], [96, 174], [110, 368]], lh);
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#a83a2d';
  ctx.fillRect(36, 212, 82, 32);
  ctx.fillRect(36, 284, 82, 34);
  B.hatch(ctx, 84, 176, 30, 192, 7, 0.22);
  ctx.restore();
  ctx.stroke();
  B.box(ctx, 46, 172, 60, 7, '#4c3b2e');
  ctx.strokeStyle = '#251a13';
  ctx.lineWidth = 1.4;
  B.line(ctx, 48, 164, 104, 164);
  for (let gx = 50; gx <= 102; gx += 8) B.line(ctx, gx, 164, gx, 172);
  B.bush(ctx, 32, 356, 24, '#2f5a3f', '#528759');
  B.bush(ctx, 574, 354, 22, '#2f5a3f', '#528759');

  B.grad(ctx, 12, 366, 576, 36, '#b09d84', '#655645');
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(12, 366, 576, 36);
  B.hatch(ctx, 14, 386, 572, 14, 10, 0.16);
  for (let px = 42; px <= 558; px += 64) B.box(ctx, px, 386, 12, 36, '#5c402c');
  ctx.strokeStyle = '#c8a66e';
  for (let px = 48; px < 540; px += 64) {
    ctx.beginPath();
    ctx.moveTo(px, 392);
    ctx.quadraticCurveTo(px + 32, 406, px + 64, 392);
    ctx.stroke();
  }
  for (const [sx, col] of [[76, 'rgba(218,88,68,.28)'], [214, 'rgba(255,222,140,.34)'], [316, 'rgba(255,222,140,.38)'], [478, 'rgba(255,222,140,.3)']]) {
    B.halo(ctx, sx, 434, 48, 'rgba(255,212,118,.2)');
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.4;
    for (let r = 0; r < 6; r += 1) B.line(ctx, sx - (18 - r * 2), 410 + r * 14, sx + (18 - r * 2), 410 + r * 14);
  }
}

export const harborLighthouseWorld = makeWorld('harbor-lighthouse', 'Lantern Pier & Harbor Bakery', 'Lantern Harbor', ANCHORS, drawHarborBackdrop);
