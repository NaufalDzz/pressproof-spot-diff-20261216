// Strict circle-clipped prop & Slip-Kind applicator with bespoke storybook EXTRA ornaments (zero stray pixels).

import { drawStoryProp } from './propPrimitives.js';
import { B } from './inkBrush.js';
import { INK } from './worldPalette.js';

const EXTRA_KIND = Object.fromEntries([
  ['bell', 'lantern beacon sign awning'],
  ['moth', 'window moon chimney vane'],
  ['ribbon', 'clock barrel wheel transom'],
  ['finch', 'citrusTree flowerpot books fountain'],
].flatMap(([v, ks]) => ks.split(' ').map((k) => [k, v])));

export function renderAnchorWithSlip(ctx, anchor, slip) {
  ctx.save();
  ctx.translate(anchor.x, anchor.y);
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(8, anchor.r - 1.5), 0, Math.PI * 2);
  ctx.clip();

  const kind = slip ? slip.kind : null;
  if (kind === 'OMITTED') return ctx.restore();

  const m = anchor.meta || {};
  const st = {
    color: anchor.color || 'crimson', baseNumeral: m.baseNumeral, altNumeral: m.altNumeral,
    baseSign: m.baseSign, altSign: m.altSign,
    tinted: kind === 'TINTED', turned: kind === 'TURNED', counted: kind === 'COUNTED',
    numeralAlt: kind === 'NUMERAL', clockAlt: kind === 'CLOCK', pattern: kind === 'PATTERN',
    shapeAlt: kind === 'SHAPE', swapped: kind === 'SWAPPED', unlit: kind === 'LIT',
    signageAlt: kind === 'SIGNAGE', weatherAlt: kind === 'WEATHER',
  };

  if (kind === 'SHADOW' || anchor.hasBaseShadow) {
    ctx.fillStyle = kind === 'SHADOW' ? 'rgba(14,8,4,.62)' : 'rgba(14,8,4,.56)';
    ctx.beginPath();
    ctx.ellipse(kind === 'SHADOW' ? -10 : 9, 15, kind === 'SHADOW' ? 17 : 16, 6.2, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();
  if (kind === 'MIRRORED') ctx.scale(-1, 1);
  else if (kind === 'SHIFTED') ctx.translate(8, -4);
  else if (kind === 'SIZED') ctx.scale(0.68, 0.68);
  else if (kind === 'TILTED') ctx.rotate(0.32);
  if (anchor.scale) ctx.scale(anchor.scale, anchor.scale);
  drawStoryProp(ctx, anchor.prop, st);
  ctx.restore();

  if (kind === 'EXTRA') drawBespokeExtra(ctx, EXTRA_KIND[anchor.prop] || 'pennant', Math.min(12, anchor.r * 0.4), -Math.min(10, anchor.r * 0.34));
  ctx.restore();
}

function drawBespokeExtra(ctx, motif, ox, oy) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.lineJoin = 'round';
  if (motif === 'bell') {
    B.poly(ctx, [[-6.5, 5], [-4.5, -5], [0, -8], [4.5, -5], [6.5, 5]], '#f2c75a');
    B.arc(ctx, 0, 7, 2.8, '#c83b2b', INK);
  } else if (motif === 'moth') {
    ctx.fillStyle = '#f5d478';
    for (const sx of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(sx * 5, -1, 5.8, 4.2, sx * -0.4, 0, Math.PI * 2);
      B.fs(ctx);
    }
    ctx.fillStyle = '#4e2e18';
    ctx.beginPath();
    ctx.ellipse(0, 0, 2, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (motif === 'ribbon') {
    B.poly(ctx, [[0, 0], [-9, -6], [-8, 6]], '#d13d2e');
    B.poly(ctx, [[0, 0], [9, -6], [8, 6]], '#d13d2e');
    B.arc(ctx, 0, 0, 3.2, '#f5cb5c', INK);
  } else if (motif === 'finch') {
    ctx.fillStyle = '#f2c144';
    ctx.beginPath();
    ctx.ellipse(0, 1, 6.5, 4.5, -0.15, 0, Math.PI * 2);
    B.fs(ctx);
    B.arc(ctx, 5, -3.5, 3.5, '#f2c144', INK);
    ctx.fillStyle = '#c83b2b';
    ctx.fillRect(7.5, -4.5, 4, 2.2);
  } else {
    B.line(ctx, -4, 9, -4, -8);
    B.poly(ctx, [[-4, -8], [10, -4], [-4, 1]], '#d44232');
  }
  ctx.restore();
}

export function renderWorldAnchors(ctx, world, slips) {
  const map = new Map((slips || []).map((s) => [s.anchorId, s]));
  for (const a of world.anchors) renderAnchorWithSlip(ctx, a, map.get(a.id) || null);
}
