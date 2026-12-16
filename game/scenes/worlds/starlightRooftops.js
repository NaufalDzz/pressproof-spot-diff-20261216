// World 10: Starlight Chimneys & Brass Dome — midnight violet cosmos, golden comet, gleaming brass observatory.

import { B, makeWorld } from '../inkBrush.js';
import { getMoodPalette, INK } from '../worldPalette.js';

const ANCHORS = [
  [96, 66, 'moon', 'midnight crescent'], [242, 66, 'kite', 'star chart', 'ochre'], [396, 66, 'vane', 'spire vane'],
  [516, 74, 'bird', 'midnight owl', 'ochre'], [82, 166, 'chimney', 'west stack'], [196, 168, 'beacon', 'signal dome'],
  [312, 166, 'clock', 'sidereal clock'], [432, 166, 'chimney', 'east stack'], [534, 174, 'transom', 'dome year', ['1890', '1845']],
  [88, 268, 'window', 'garret dormer'], [204, 268, 'cat', 'rooftop cat'], [318, 268, 'lantern', 'terrace lamp'],
  [428, 272, 'citrusTree', 'roof planter'], [526, 268, 'window', 'cupola pane'], [112, 374, 'awning', 'balcony awning', 'plum'],
  [256, 372, 'sign', 'Star Guild sign', ['STAR', 'MOON']], [396, 374, 'barrel', 'cistern tank', { meta: { countText: '3 → 2 hoops' } }],
  [512, 374, 'books', 'star-atlas stack'],
];

const WINS = [[22, 96, 22, 30, 1], [94, 96], [22, 208, 24, 32], [94, 208, 24, 32]];
const ROW = [
  [18, 214, 146, 306, 48, '#7a5c8a', '#533b64', '#262b4d', false, WINS, null],
  [162, 226, 144, 294, 42, '#9677a0', '#6b4f78', '#332e54', false, WINS, null],
  [304, 206, 144, 314, 0, '#856594', '#5c426e', '#283152', false, WINS, null],
  [446, 220, 138, 300, 46, '#a082a8', '#745680', '#253454', false, WINS, null],
];

function drawBackdrop(ctx, mood, seed) {
  const sky = { ...getMoodPalette('twilight'), top: '#17113b', mid: '#3a266e', horizon: '#8b5ea3', isNight: true, stars: 64 };
  B.sky(ctx, 600, 326, sky, seed);
  ctx.strokeStyle = 'rgba(255,232,148,0.72)';
  ctx.lineWidth = 2.4;
  B.line(ctx, 142, 42, 224, 88);
  B.halo(ctx, 312, 180, 180, 'rgba(255,212,118,0.28)');
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  const dg = ctx.createRadialGradient(294, 152, 12, 312, 174, 86);
  dg.addColorStop(0, '#ffe394');
  dg.addColorStop(0.6, '#cc983a');
  dg.addColorStop(1, '#75501a');
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.arc(312, 206, 76, Math.PI, Math.PI * 2);
  ctx.closePath();
  B.fs(ctx);
  B.box(ctx, 302, 130, 20, 76, '#1e2544');
  B.rows(ctx, ROW, '#ffdd72');
}

export const starlightRooftopsWorld = makeWorld('starlight-rooftops', 'Starlight Chimneys & Brass Dome', 'Meridian Mansard Row', ANCHORS, drawBackdrop);
