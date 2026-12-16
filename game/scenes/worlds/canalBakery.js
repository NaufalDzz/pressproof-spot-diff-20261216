// World 5: Millrace Canal & Pastry Bridge — Venetian coral-terracotta facades over vibrant turquoise canal.

import { B, makeWorld } from '../inkBrush.js';
import { getMoodPalette, INK } from '../worldPalette.js';

const ANCHORS = [
  [94, 66, 'moon', 'canal moon'], [248, 68, 'vane', 'millhouse vane'], [404, 74, 'chimney', 'pastry chimney'],
  [522, 72, 'bird', 'canal swallow', 'cobalt'], [84, 168, 'window', 'rose dormer'], [196, 166, 'clock', 'millrace clock'],
  [308, 168, 'banner', 'guild banner', 'ochre'], [422, 168, 'transom', 'canal lock date', ['1876', '1839']],
  [528, 170, 'window', 'attic casement'], [112, 274, 'awning', 'pastry awning', 'crimson'], [232, 268, 'sign', 'bakery board', ['TART', 'ROLL']],
  [356, 266, 'lantern', 'keystone lamp'], [486, 278, 'wheel', 'oak waterwheel'], [88, 368, 'flowerpot', 'rail planter'],
  [244, 362, 'cat', 'parapet cat'], [398, 368, 'barrel', 'flour cask'], [164, 458, 'boat', 'flower barge', 'sage'], [432, 460, 'boat', 'baker skiff', 'crimson'],
];

const ROW = [
  [24, 152, 126, 214, 48, '#e89682', '#c46c5c', '#296b75', false, [[78, 52, 22, 28, 1]], [48, 30, 50, '#583124']],
  [150, 138, 112, 228, 52, '#f5c79e', '#d49d72', '#a83c2e', true, [[42, 56]], null],
  [342, 146, 118, 220, 50, '#e39e7a', '#be7556', '#215f69', false, [[46, 56, 22, 28, 1]], null],
  [460, 156, 120, 210, 44, '#f2b89a', '#cf8d6e', '#94372d', true, [[20, 52]], null],
];

function drawBackdrop(ctx, mood, seed) {
  const sky = { ...getMoodPalette(mood), waterTop: '#248c94', waterBot: '#114d58' };
  B.sky(ctx, 600, 388, sky, seed);
  B.halo(ctx, 300, 280, 210, sky.ambientGlow);
  B.water(ctx, 384, 600, 520, sky, seed);
  B.rows(ctx, ROW, sky.windowGlow);
  ctx.fillStyle = '#d6c19e';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(0, 386);
  ctx.lineTo(0, 356);
  ctx.quadraticCurveTo(300, 316, 600, 356);
  ctx.lineTo(600, 386);
  ctx.lineTo(396, 386);
  ctx.quadraticCurveTo(300, 336, 204, 386);
  ctx.closePath();
  B.fs(ctx);
  ctx.fillStyle = '#123a44';
  ctx.beginPath();
  ctx.moveTo(212, 386);
  ctx.quadraticCurveTo(300, 342, 388, 386);
  ctx.closePath();
  B.fs(ctx);
  B.bush(ctx, 42, 354, 24, '#2d6e52', '#4ea678');
  B.bush(ctx, 560, 352, 24, '#2d6e52', '#4ea678');
}

export const canalBakeryWorld = makeWorld('canal-bakery', 'Millrace Canal & Pastry Bridge', 'Millrace Waterway', ANCHORS, drawBackdrop);
