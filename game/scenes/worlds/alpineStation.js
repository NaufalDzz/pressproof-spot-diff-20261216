// World 6: Summit Viaduct & Steam Express — glacier-cyan sky, snow-white alpine peaks, emerald express train.

import { B, makeWorld } from '../inkBrush.js';
import { getMoodPalette, INK } from '../worldPalette.js';

const ANCHORS = [
  [88, 66, 'moon', 'summit moon'], [248, 62, 'bird', 'ridge falcon', 'cobalt'], [404, 74, 'vane', 'station vane'],
  [526, 80, 'chimney', 'ticket chimney'], [112, 168, 'chimney', 'express funnel'], [232, 170, 'lantern', 'semaphore lamp'],
  [356, 168, 'clock', 'station clock'], [484, 170, 'transom', 'elevation plaque', ['1891', '1847']], [96, 266, 'wheel', 'drive wheel'],
  [212, 266, 'wheel', 'carriage wheel'], [326, 266, 'sign', 'Summit board', ['ALPS', 'PASS']], [446, 272, 'awning', 'platform canopy', 'crimson'],
  [544, 266, 'window', 'depot window'], [112, 372, 'banner', 'viaduct crest', 'cobalt'], [256, 372, 'beacon', 'bridge beacon'],
  [404, 374, 'barrel', 'luggage cask'], [184, 458, 'cat', 'station cat'], [468, 458, 'flowerpot', 'edelweiss urn'],
];

function drawBackdrop(ctx, mood, seed) {
  const sky = { ...getMoodPalette(mood), top: '#3c85b8', mid: '#8acbe8', horizon: '#e6f6fc' };
  B.sky(ctx, 600, 396, sky, seed);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  for (const [x1, px, py, x2, col] of [[0, 114, 96, 246, '#48769c'], [148, 294, 70, 444, '#36628a'], [348, 492, 102, 600, '#5280a6']]) {
    B.poly(ctx, [[x1, 340], [px, py], [x2, 340]], col);
    B.poly(ctx, [[px, py], [px - 56, py + 94], [px - 14, py + 72], [px + 12, py + 92], [px + 58, py + 86]], '#f8fcff');
  }
  B.rows(ctx, [[344, 152, 234, 176, 52, '#f2eadb', '#d2c8b8', '#2a5a78', true, [[28, 44, 26, 32, 1], [122, 44, 26, 32]], [74, 32, 52, '#4d2b1a']]], sky.windowGlow);
  ctx.fillStyle = '#1f3640';
  ctx.beginPath();
  ctx.roundRect(54, 210, 118, 52, 8);
  B.fs(ctx);
  ctx.fillStyle = '#e5b84c';
  ctx.fillRect(68, 224, 92, 6);
  B.box(ctx, 174, 206, 134, 56, '#1e6e58');
  for (let wx = 186; wx <= 278; wx += 30) B.box(ctx, wx, 218, 20, 22, '#ffe892');
  B.grad(ctx, 0, 290, 600, 116, '#cfd8de', '#8a9aa6');
  ctx.strokeRect(0, 290, 600, 116);
  for (let ax = 48; ax < 560; ax += 132) {
    ctx.fillStyle = '#1d3b4c';
    ctx.beginPath();
    ctx.roundRect(ax, 326, 84, 82, [42, 42, 0, 0]);
    B.fs(ctx);
  }
  B.cobble(ctx, 404, 600, 520, '#9db4c4', '#c9dce8');
  B.bush(ctx, 36, 404, 30, '#1e5246', '#3d826c');
  B.bush(ctx, 566, 404, 30, '#1e5246', '#3d826c');
}

export const alpineStationWorld = makeWorld('alpine-station', 'Summit Viaduct & Steam Express', 'Highpass Railway', ANCHORS, drawBackdrop);
