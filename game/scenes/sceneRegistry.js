// Registry of all 12 hand-inked storybook worlds + live canvas miniature & colorful Codex specimen renderers.

import { harborLighthouseWorld } from './worlds/harborLighthouse.js';
import { clocktowerSquareWorld } from './worlds/clocktowerSquare.js';
import { bookbindersLoftWorld } from './worlds/bookbindersLoft.js';
import { glasshouseOrangerieWorld } from './worlds/glasshouseOrangerie.js';
import { canalBakeryWorld } from './worlds/canalBakery.js';
import { alpineStationWorld } from './worlds/alpineStation.js';
import { marionetteStageWorld } from './worlds/marionetteStage.js';
import { timberTownhouseWorld } from './worlds/timberTownhouse.js';
import { tradeBrigantineWorld } from './worlds/tradeBrigantine.js';
import { starlightRooftopsWorld } from './worlds/starlightRooftops.js';
import { ciderOrchardWorld } from './worlds/ciderOrchard.js';
import { lanternBazaarWorld } from './worlds/lanternBazaar.js';
import { renderAnchorWithSlip, renderWorldAnchors } from './applySlip.js';
import { B } from './inkBrush.js';
import { applyPaperFinish } from '../feel/paperGrain.js';
import { PLATE_H, PLATE_W } from '../rules/mirrorCoords.js';

export const WORLD_ORDER = [
  harborLighthouseWorld, clocktowerSquareWorld, bookbindersLoftWorld, glasshouseOrangerieWorld,
  canalBakeryWorld, alpineStationWorld, marionetteStageWorld, timberTownhouseWorld,
  tradeBrigantineWorld, starlightRooftopsWorld, ciderOrchardWorld, lanternBazaarWorld,
];

const WORLD_MAP = Object.fromEntries(WORLD_ORDER.map((w) => [w.id, w]));
export const getWorldById = (id) => WORLD_MAP[id] || WORLD_ORDER[0];

const CODEX_THEMES = [
  ['#25375c', '#7a637d', '#584c45'],
  ['#123b3f', '#246664', '#1d3634'],
  ['#3c6f9c', '#8ab8d4', '#867461'],
  ['#5c1d24', '#8f3032', '#6a4629'],
  ['#4e325c', '#9c6878', '#335f78'],
  ['#4a5a3a', '#c99352', '#7d5a3b'],
];

export function renderFullPlate(ctx, world, plate, slipsOrNull, scale = 1) {
  ctx.save();
  ctx.scale(scale, scale);
  world.drawBackdrop(ctx, plate.mood, plate.seed);
  renderWorldAnchors(ctx, world, slipsOrNull);
  applyPaperFinish(ctx);
  ctx.restore();
}

export function renderPlateThumbnail(canvas, plate) {
  const ctx = canvas.getContext('2d');
  const world = getWorldById(plate.worldId);
  ctx.save();
  ctx.scale(canvas.width / PLATE_W, canvas.height / PLATE_H);
  world.drawBackdrop(ctx, plate.mood, plate.seed);
  renderWorldAnchors(ctx, world, null);
  ctx.restore();
}

export function renderCodexSpecimen(canvas, slipKind, idx = 0) {
  const ctx = canvas.getContext('2d');
  const { width: w, height: h } = canvas;
  const half = w * 0.5;
  const [top, mid, floor] = CODEX_THEMES[idx % 6];
  B.grad(ctx, 0, 0, w, h * 0.68, top, mid);
  // Subtle engraved storybook vignette motif inside each specimen card.
  const t = idx % 6;
  if (t === 0 || t === 4) {
    for (const [sx, sy] of [[24, 24], [62, 18], [122, 22], [164, 28]]) B.arc(ctx, sx, sy, 1.3, 'rgba(255,240,188,.72)');
  } else if (t === 1) {
    ctx.strokeStyle = 'rgba(154,220,206,.28)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(half, h * 0.68, 72, Math.PI, Math.PI * 2);
    ctx.stroke();
  } else if (t === 3) {
    ctx.strokeStyle = 'rgba(242,200,100,.4)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(3, 3, w - 6, h - 6);
  }
  ctx.fillStyle = slipKind.id === 'SHADOW' ? '#e5d2a6' : floor;
  ctx.fillRect(0, h * 0.64, w, h * 0.36);
  ctx.fillStyle = 'rgba(255,232,168,.24)';
  ctx.fillRect(0, h * 0.64, w, 2);

  const base = {
    x: half * 0.5, y: h * 0.52, r: Math.min(half, h) * 0.46,
    prop: slipKind.sampleProp, color: 'crimson', hasBaseShadow: slipKind.id === 'SHADOW',
    scale: 1.24, meta: { baseNumeral: '1894', altNumeral: '1849', baseSign: 'BAKE', altSign: 'CAKE' },
  };
  renderAnchorWithSlip(ctx, base, null);
  renderAnchorWithSlip(ctx, { ...base, x: half * 1.5 }, { kind: slipKind.id });

  ctx.strokeStyle = '#e6c26b';
  ctx.lineWidth = 2;
  B.line(ctx, half, 0, half, h);
  ctx.fillStyle = 'rgba(18,12,8,0.78)';
  ctx.fillRect(4, 4, 44, 14);
  ctx.fillRect(half + 4, 4, 42, 14);
  ctx.fillStyle = '#f8e6bd';
  ctx.font = '800 8.5px "Trebuchet MS", sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('MASTER', 8, 11);
  ctx.fillText('PROOF', half + 8, 11);
}
