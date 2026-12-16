// World 2: Bellmarket Cobble Square — bright cerulean sky, copper-green belfry dome, sunlit limestone plaza.

import { B, makeWorld } from '../inkBrush.js';
import { getMoodPalette, INK } from '../worldPalette.js';

const ANCHORS = [
  [92, 66, 'moon', 'plaza moon'], [300, 66, 'vane', 'belfry vane'], [504, 78, 'chimney', 'guild chimney'],
  [96, 168, 'window', 'loft window'], [204, 164, 'bird', 'belfry pigeon', 'cobalt'], [300, 166, 'clock', 'belfry clock'],
  [404, 166, 'banner', 'plaza banner', 'cobalt'], [512, 170, 'transom', 'hall year', ['1884', '1849']],
  [88, 266, 'sign', 'Bell Inn sign', ['BELL', 'WELL']], [196, 272, 'awning', 'florist awning', 'sage'],
  [300, 266, 'lantern', 'arch lantern'], [408, 272, 'awning', 'stall awning', 'crimson'],
  [520, 266, 'window', 'shop window'], [96, 374, 'citrusTree', 'plaza bay tree'],
  [300, 382, 'fountain', 'square fountain', { meta: { countText: '3 → 1 jets' } }],
  [504, 374, 'barrel', 'brewer cask'], [186, 458, 'cat', 'market cat'], [422, 458, 'books', 'stall folios'],
];

const ROW = [
  [24, 152, 126, 214, 52, '#f2dec0', '#d4ba92', '#9e3e2f', true, [[72, 52]], [46, 32, 54, '#5b3421']],
  [148, 174, 100, 192, 44, '#e6c6aa', '#c49d7e', '#3a6280', false, [[38, 34, 24, 30, 1]], null],
  [352, 170, 106, 196, 46, '#f6dfb2', '#d6b882', '#8c3b2c', true, [[42, 34, 24, 30, 1]], null],
  [454, 146, 124, 220, 56, '#dfd0b4', '#b9a684', '#2c6b60', false, [[22, 48]], [44, 32, 52, '#473021']],
];

function drawBackdrop(ctx, mood, seed) {
  const sky = { ...getMoodPalette(mood), top: '#2b6cb0', mid: '#6cb4e0', horizon: '#f5ebd0' };
  B.sky(ctx, 600, 366, sky, seed);
  B.halo(ctx, 300, 250, 210, sky.ambientGlow);
  B.rows(ctx, ROW, sky.windowGlow);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  B.grad(ctx, 252, 114, 96, 252, '#f6ebd4', '#cbb694');
  ctx.strokeRect(252, 114, 96, 252);
  ctx.fillStyle = '#2d9480';
  ctx.beginPath();
  ctx.moveTo(244, 116);
  ctx.quadraticCurveTo(300, 54, 356, 116);
  ctx.closePath();
  B.fs(ctx);
  ctx.fillStyle = '#382a24';
  ctx.beginPath();
  ctx.roundRect(272, 294, 56, 72, [28, 28, 0, 0]);
  B.fs(ctx);
  B.cobble(ctx, 364, 600, 520, '#8d7d6c', '#b09e8a');
  B.bush(ctx, 46, 366, 22, '#347345', '#5da664');
  B.bush(ctx, 554, 366, 22, '#347345', '#5da664');
}

export const clocktowerSquareWorld = makeWorld('clocktower-square', 'Bellmarket Cobble Square', 'Old Belfry Quarter', ANCHORS, drawBackdrop);
