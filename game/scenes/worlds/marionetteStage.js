// World 7: Grand Marionette Stage — scarlet velvet proscenium, gilt frame, starry cobalt backdrop.

import { B, makeWorld } from '../inkBrush.js';
import { INK } from '../worldPalette.js';

const ANCHORS = [
  [162, 84, 'moon', 'stage moon'], [300, 74, 'transom', 'proscenium year', ['1889', '1835']], [438, 84, 'kite', 'star medallion', 'ochre'],
  [76, 174, 'lantern', 'west sconce'], [184, 174, 'banner', 'stage pennant', 'cobalt'], [300, 176, 'clock', 'stage clock'],
  [416, 174, 'banner', 'troupe banner', 'crimson'], [524, 174, 'lantern', 'east sconce'], [112, 274, 'bird', 'songbird puppet', 'ochre'],
  [236, 276, 'awning', 'booth canopy', 'crimson'], [364, 274, 'sign', 'act placard', ['ACT I', 'ACT V']], [486, 276, 'window', 'castle window'],
  [96, 374, 'citrusTree', 'wing topiary'], [224, 376, 'cat', 'stage cat'], [366, 376, 'books', 'prompter scripts'],
  [504, 374, 'barrel', 'orchestra drum'], [174, 462, 'beacon', 'brass footlight'], [424, 462, 'flowerpot', 'rose bouquet'],
];

function drawBackdrop(ctx) {
  B.grad(ctx, 0, 0, 600, 396, '#142048', '#3c3e75', '#243572');
  for (let i = 0; i < 34; i += 1) B.arc(ctx, 82 + ((i * 59) % 436), 56 + ((i * 41) % 210), i % 3 === 0 ? 1.8 : 1.1, 'rgba(255,232,168,.8)');
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  B.box(ctx, 210, 210, 180, 164, '#363f70');
  B.box(ctx, 256, 150, 88, 224, '#4c548a');

  const cg = ctx.createLinearGradient(0, 0, 102, 0);
  cg.addColorStop(0, '#6e0f17');
  cg.addColorStop(0.55, '#b8202c');
  cg.addColorStop(1, '#7a121b');
  ctx.fillStyle = cg;
  for (const [edge, inner, curve] of [[0, 106, 70], [600, 494, 530]]) {
    ctx.beginPath();
    ctx.moveTo(edge, 0);
    ctx.lineTo(inner, 0);
    ctx.quadraticCurveTo(curve, 195, inner - Math.sign(inner - edge) * 6, 394);
    ctx.lineTo(edge, 394);
    ctx.closePath();
    B.fs(ctx);
  }
  ctx.fillStyle = '#a81c28';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(600, 0);
  ctx.lineTo(600, 62);
  ctx.quadraticCurveTo(450, 92, 300, 66);
  ctx.quadraticCurveTo(150, 92, 0, 62);
  ctx.closePath();
  B.fs(ctx);
  ctx.strokeStyle = '#f2c864';
  ctx.lineWidth = 3.2;
  ctx.strokeRect(10, 10, 580, 500);
  B.grad(ctx, 0, 386, 600, 134, '#a6703c', '#5c3618');
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  B.line(ctx, 0, 386, 600, 386);
  B.halo(ctx, 174, 444, 130, 'rgba(255,214,116,0.28)');
  B.halo(ctx, 424, 444, 130, 'rgba(255,214,116,0.28)');
}

export const marionetteStageWorld = makeWorld('marionette-stage', 'Grand Marionette Stage', 'Velvet Proscenium Hall', ANCHORS, drawBackdrop);
