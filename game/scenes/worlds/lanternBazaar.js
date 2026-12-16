// World 12: Twilight Floating Night Market — vivid magenta-plum sky, saffron-jade pavilions, crimson bridge.

import { B, makeWorld } from '../inkBrush.js';
import { getMoodPalette, INK } from '../worldPalette.js';

const ANCHORS = [
  [94, 66, 'moon', 'market moon'], [248, 66, 'kite', 'silk kite', 'crimson'], [404, 66, 'vane', 'pavilion finial'],
  [522, 74, 'bird', 'night heron', 'cobalt'], [84, 168, 'lantern', 'west lantern'], [196, 168, 'banner', 'tea banner', 'crimson'],
  [308, 166, 'transom', 'gate seal', ['1893', '1849']], [422, 168, 'lantern', 'ridge lantern'], [528, 170, 'window', 'lattice screen'],
  [108, 272, 'awning', 'spice canopy', 'ochre'], [228, 268, 'sign', 'tea shingle', ['SILK', 'JADE']], [344, 268, 'clock', 'watch dial'],
  [472, 272, 'awning', 'jade canopy', 'teal'], [146, 362, 'beacon', 'pillar lantern'], [300, 356, 'cat', 'bridge cat'],
  [454, 364, 'flowerpot', 'lotus urn'], [162, 458, 'boat', 'spice sampan', 'crimson'], [434, 460, 'boat', 'flower boat', 'ochre'],
];

function drawBackdrop(ctx, mood, seed) {
  const sky = { ...getMoodPalette('dusk'), top: '#3a1848', mid: '#842b64', horizon: '#f28b6b', waterTop: '#2a1d4d', waterBot: '#130c29', isNight: true, stars: 44 };
  B.sky(ctx, 600, 392, sky, seed);
  B.water(ctx, 388, 600, 520, sky, seed);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  for (const [x, y, w, h, wall, roof] of [
    [26, 174, 166, 194, '#f2c88d', '#a62632'],
    [204, 148, 192, 220, '#fce0a2', '#1f7068'],
    [408, 172, 166, 196, '#f0be88', '#9e2644'],
  ]) {
    B.box(ctx, x, y, w, h, wall);
    B.box(ctx, x + 18, y + 44, w - 36, 46, '#ffda72');
    ctx.fillStyle = roof;
    ctx.beginPath();
    ctx.moveTo(x - 18, y + 8);
    ctx.quadraticCurveTo(x + w * 0.25, y - 8, x + w * 0.5, y - 42);
    ctx.quadraticCurveTo(x + w * 0.75, y - 8, x + w + 18, y + 8);
    ctx.closePath();
    B.fs(ctx);
    B.halo(ctx, x + w * 0.5, y + 72, 96, 'rgba(255,196,92,0.3)');
  }
  ctx.fillStyle = '#cc2e2e';
  ctx.beginPath();
  ctx.moveTo(64, 388);
  ctx.quadraticCurveTo(300, 320, 536, 388);
  ctx.lineTo(536, 404);
  ctx.quadraticCurveTo(300, 342, 64, 404);
  ctx.closePath();
  B.fs(ctx);
  B.halo(ctx, 160, 444, 78, 'rgba(255,184,90,0.28)');
  B.halo(ctx, 300, 452, 86, 'rgba(255,120,148,0.24)');
  B.halo(ctx, 442, 446, 78, 'rgba(110,234,200,0.24)');
  B.bush(ctx, 32, 368, 26, '#1f544a', '#398a74');
  B.bush(ctx, 568, 368, 26, '#1f544a', '#398a74');
}

export const lanternBazaarWorld = makeWorld('lantern-bazaar', 'Twilight Floating Night Market', 'Saffron Lantern Reach', ANCHORS, drawBackdrop);
