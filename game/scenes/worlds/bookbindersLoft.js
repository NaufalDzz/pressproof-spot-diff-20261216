// World 3: The Gilded Bindery & Printshop — rich mahogany shelves, candle-amber studio arches, oak proof table.

import { B, makeWorld } from '../inkBrush.js';
import { INK } from '../worldPalette.js';

const ANCHORS = [
  [112, 94, 'window', 'west casement'], [300, 84, 'transom', 'founding plaque', ['1887', '1839']], [488, 94, 'window', 'east casement'],
  [186, 174, 'lantern', 'bindery lamp'], [300, 174, 'clock', 'regulator clock'], [414, 174, 'lantern', 'typesetter lamp'],
  [526, 184, 'banner', 'bindery tapestry', 'plum'], [84, 268, 'books', 'shelf folios'], [196, 266, 'bird', 'rafters owl', 'ochre'],
  [300, 274, 'wheel', 'press flywheel'], [412, 266, 'sign', 'bindery board', ['FOLIO', 'INKED']], [522, 272, 'books', 'gilt ledgers'],
  [112, 374, 'flowerpot', 'flower vase'], [236, 376, 'books', 'proof quartos'], [366, 374, 'wateringCan', 'press oiler'],
  [486, 376, 'cat', 'printshop cat'], [162, 462, 'barrel', 'lampblack cask'], [438, 462, 'kite', 'watermark tile', 'crimson'],
];

function drawBackdrop(ctx) {
  B.grad(ctx, 0, 0, 600, 392, '#3d1e12', '#2d150c', '#63331d');
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  const spines = ['#b83228', '#2a6b7c', '#3c7a4c', '#e0a236', '#7a3f82'];
  for (const bx of [24, 456]) {
    B.box(ctx, bx, 134, 120, 232, '#241108');
    for (let s = 0; s < 4; s += 1) {
      const sy = 178 + s * 52;
      B.box(ctx, bx, sy, 120, 7, '#7c4b27');
      for (let b = 0; b < 9; b += 1) {
        const bh = 28 + ((b * 7 + s * 5) % 12);
        B.box(ctx, bx + 6 + b * 12, sy - bh, 11, bh, spines[(b + s) % 5]);
      }
    }
  }
  ctx.fillStyle = '#2a1a12';
  ctx.beginPath();
  ctx.roundRect(172, 126, 256, 252, [120, 120, 0, 0]);
  B.fs(ctx);
  B.win(ctx, 224, 144, 34, 52, true, '#ffe078');
  B.win(ctx, 342, 144, 34, 52, true, '#ffe078');
  ctx.fillStyle = '#263238';
  ctx.fillRect(262, 206, 12, 152);
  ctx.fillRect(326, 206, 12, 152);
  B.box(ctx, 250, 204, 100, 14, '#263238');
  B.halo(ctx, 186, 198, 135, 'rgba(255,204,102,0.34)');
  B.halo(ctx, 414, 198, 135, 'rgba(255,204,102,0.34)');
  B.grad(ctx, 0, 386, 600, 134, '#7d4b26', '#462612');
  B.box(ctx, 26, 362, 548, 42, '#b07842');
  B.box(ctx, 26, 404, 548, 12, '#6c421e');
  ctx.strokeStyle = 'rgba(30,16,8,0.45)';
  ctx.lineWidth = 1.4;
  for (let py = 434; py < 520; py += 20) B.line(ctx, 0, py, 600, py);
}

export const bookbindersLoftWorld = makeWorld('bookbinders-loft', 'The Gilded Bindery & Printshop', 'Typefoundry Lane', ANCHORS, drawBackdrop);
