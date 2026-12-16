// World 9: The Trade Brigantine "Marigold" — crisp ivory sails over sunlit azure-turquoise trade swells.

import { B, makeWorld } from '../inkBrush.js';
import { getMoodPalette, INK } from '../worldPalette.js';

const ANCHORS = [
  [88, 66, 'moon', 'trade moon'], [224, 66, 'banner', 'foremast burgee', 'crimson'], [368, 62, 'vane', 'mainmast finial'],
  [508, 74, 'bird', 'sea albatross', 'cobalt'], [162, 164, 'kite', 'foresail emblem', 'ochre'], [288, 162, 'lantern', 'crow-nest lamp'],
  [404, 164, 'kite', 'mainsail compass', 'crimson'], [516, 174, 'bird', 'yardarm parrot', 'sage'], [96, 266, 'beacon', 'bowsprit beacon'],
  [214, 274, 'awning', 'captain canopy', 'teal'], [344, 274, 'wheel', 'ship helm'], [472, 268, 'clock', 'ship dial'],
  [146, 360, 'barrel', 'deck cask'], [268, 362, 'cat', 'ship cat'], [392, 362, 'transom', 'hull registry', ['1886', '1842']],
  [504, 360, 'window', 'stern gallery'], [132, 458, 'boat', 'jollyboat', 'ochre'], [368, 458, 'sign', 'crest board', ['GOLD', 'PORT']],
];

function drawBackdrop(ctx, mood, seed) {
  const sky = { ...getMoodPalette(mood), top: '#2476a8', mid: '#6bc0de', horizon: '#fef0c8', waterTop: '#16879c', waterBot: '#0b4460' };
  B.sky(ctx, 600, 412, sky, seed);
  B.halo(ctx, 300, 260, 220, 'rgba(255,232,162,0.22)');
  B.water(ctx, 404, 600, 520, sky, seed);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  B.box(ctx, 218, 76, 10, 250, '#5c3b20');
  B.box(ctx, 362, 68, 12, 258, '#5c3b20');
  const sg = ctx.createLinearGradient(130, 100, 440, 260);
  sg.addColorStop(0, '#fff9e8');
  sg.addColorStop(1, '#e6ce9e');
  ctx.fillStyle = sg;
  for (const [x1, y1, x2, y2, x3, y3, x4, y4] of [
    [122, 118, 220, 114, 240, 220, 112, 214],
    [264, 106, 446, 110, 458, 232, 258, 226],
  ]) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) * 0.5, y1 - 12, x2, y2);
    ctx.quadraticCurveTo(x2 + 18, (y2 + y3) * 0.5, x3, y3);
    ctx.quadraticCurveTo((x3 + x4) * 0.5, y3 - 10, x4, y4);
    ctx.quadraticCurveTo(x1 + 12, (y1 + y4) * 0.5, x1, y1);
    ctx.closePath();
    B.fs(ctx);
  }
  const hg = ctx.createLinearGradient(0, 304, 0, 412);
  hg.addColorStop(0, '#9e5628');
  hg.addColorStop(0.5, '#6e3716');
  hg.addColorStop(1, '#44200c');
  B.poly(ctx, [[64, 308], [132, 326], [436, 326], [548, 294], [526, 410], [118, 410]], hg);
  B.box(ctx, 108, 344, 422, 7, '#f2c85b');
}

export const tradeBrigantineWorld = makeWorld('trade-brigantine', 'The Trade Brigantine "Marigold"', 'Spice Trade Strait', ANCHORS, drawBackdrop);
