// World 8: Four-Room Timber Townhouse — vivid pastel 4-room Victorian dollhouse cutaway.

import { B, makeWorld } from '../inkBrush.js';
import { getMoodPalette, INK } from '../worldPalette.js';

const ANCHORS = [
  [92, 66, 'moon', 'townhouse moon'], [300, 60, 'vane', 'attic vane'], [486, 74, 'chimney', 'brick chimney'],
  [214, 152, 'window', 'loft dormer'], [386, 152, 'books', 'attic folios'], [112, 244, 'clock', 'mantel clock'],
  [224, 238, 'lantern', 'parlor lamp'], [368, 244, 'window', 'study window'], [488, 244, 'bird', 'study canary', 'ochre'],
  [112, 344, 'wateringCan', 'copper kettle'], [228, 340, 'sign', 'spice board', ['TEA', 'JAM']], [368, 344, 'books', 'desk volumes'],
  [488, 346, 'cat', 'hearth tabby'], [300, 420, 'transom', 'door number', ['142', '198']], [96, 454, 'citrusTree', 'stoop bay tree'],
  [204, 458, 'flowerpot', 'porch blooms'], [404, 458, 'barrel', 'rain barrel'], [512, 454, 'lantern', 'gate lamp'],
];

function drawBackdrop(ctx, mood, seed) {
  B.sky(ctx, 600, 444, getMoodPalette('rose'), seed);
  B.cobble(ctx, 438, 600, 520, '#7c7063', '#9a8c7c');
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  B.poly(ctx, [[46, 198], [300, 72], [554, 198]], '#3c516e');
  B.poly(ctx, [[118, 194], [300, 102], [482, 194]], '#8c5c3e');
  B.box(ctx, 62, 196, 476, 244, '#faf0d6');
  for (const [rx, ry, rw, rh, col] of [
    [72, 206, 222, 98, '#eb9ca0'],
    [306, 206, 222, 98, '#73bfb4'],
    [72, 314, 222, 114, '#f5d778'],
    [306, 314, 222, 114, '#b89ad4'],
  ]) {
    ctx.fillStyle = col;
    ctx.fillRect(rx, ry, rw, rh);
  }
  B.box(ctx, 62, 304, 476, 10, '#5a3a22');
  B.box(ctx, 294, 196, 12, 244, '#5a3a22');
  for (const [hx, hy] of [[180, 254], [418, 254], [180, 368], [418, 368]]) B.halo(ctx, hx, hy, 88, 'rgba(255,234,168,0.28)');
  B.bush(ctx, 32, 424, 28, '#347348', '#5ca666');
  B.bush(ctx, 568, 424, 28, '#347348', '#5ca666');
}

export const timberTownhouseWorld = makeWorld('timber-townhouse', 'Four-Room Timber Townhouse', 'Linden Terrace', ANCHORS, drawBackdrop);
