// World 11: Cider Mill & Harvest Barn — fiery scarlet-russet autumn orchard & bold red timber barn.

import { B, makeWorld } from '../inkBrush.js';
import { getMoodPalette, INK } from '../worldPalette.js';

const ANCHORS = [
  [96, 66, 'moon', 'harvest crescent'], [296, 64, 'vane', 'barn vane'], [486, 76, 'chimney', 'cider chimney'],
  [112, 168, 'bird', 'orchard robin', 'crimson'], [224, 168, 'window', 'hayloft shutter'], [344, 168, 'clock', 'press clock'],
  [468, 170, 'transom', 'barn date', ['1878', '1835']], [86, 274, 'citrusTree', 'west sapling'], [196, 268, 'sign', 'Cider board', ['CIDER', 'APPLE']],
  [304, 266, 'lantern', 'barn lantern'], [416, 268, 'banner', 'fair bunting', 'ochre'], [522, 278, 'wheel', 'press wheel'],
  [112, 374, 'barrel', 'oak cask'], [248, 374, 'awning', 'tasting stall', 'crimson'], [386, 374, 'wateringCan', 'cider pitcher'],
  [504, 374, 'citrusTree', 'apple tree'], [184, 458, 'cat', 'barn cat'], [422, 458, 'flowerpot', 'marigold urn'],
];

const ROW = [
  [162, 146, 228, 236, 62, '#c43426', '#8f2017', '#422d24', true, [[30, 58, 24, 28], [174, 58, 24, 28]], [88, 52, 66, '#582414']],
  [386, 178, 174, 204, 48, '#f0be7a', '#c99352', '#7d3422', false, [[32, 42, 22, 28, 1]], null],
];

function drawBackdrop(ctx, mood, seed) {
  const sky = { ...getMoodPalette('golden'), top: '#b8502c', mid: '#e8903e', horizon: '#ffe18c' };
  B.sky(ctx, 600, 388, sky, seed);
  B.halo(ctx, 290, 260, 230, 'rgba(255,214,104,0.34)');
  ctx.fillStyle = '#c97828';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, 344);
  ctx.quadraticCurveTo(160, 256, 330, 314);
  ctx.quadraticCurveTo(480, 250, 600, 304);
  ctx.lineTo(600, 388);
  ctx.lineTo(0, 388);
  ctx.closePath();
  B.fs(ctx);
  B.bush(ctx, 62, 248, 52, '#bf3420', '#f07c2e');
  B.bush(ctx, 134, 272, 42, '#d66f1c', '#f5b536');
  B.bush(ctx, 540, 258, 50, '#b52e1e', '#eb6e28');
  B.rows(ctx, ROW, '#ffe68c');
  B.cobble(ctx, 378, 600, 520, '#9c6c3b', '#bf8c50');
}

export const ciderOrchardWorld = makeWorld('cider-orchard', 'Cider Mill & Harvest Barn', 'Russet Orchard Lane', ANCHORS, drawBackdrop);
