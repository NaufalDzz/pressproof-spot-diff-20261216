// Embossed gold-vermilion wax seal rings, crimson dried X marks, shared pill labels, and floating find toasts.

import { logicalToProof, PLATE_H, PLATE_W } from '../rules/mirrorCoords.js';

export const createToastQueue = () => [];
export const pushFindToast = (q, toast) => q.push({ ...toast, bornAt: toast.clockTime, life: 2.8 });

export function drawPill(ctx, cx, cy, w, h, r, fill, stroke, text, txtCol, font = '800 10px sans-serif') {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke || fill;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(cx - w * 0.5, cy - h * 0.5, w, h, r);
  ctx.fill();
  if (stroke) ctx.stroke();
  if (text) {
    ctx.fillStyle = txtCol;
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, cy + 0.5);
  }
}

function ring(ctx, x, y, r, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

function badge(ctx, x, y, fill, stroke, txtCol, label) {
  drawPill(ctx, x, y, 21, 21, 10.5, fill, stroke, label, txtCol, '800 11px sans-serif');
}

export function drawWaxMarkers(ctx, slips, side, transform, now) {
  ctx.save();
  for (const s of slips) {
    if (s.status === 'hidden') continue;
    const p = side === 'proof' ? logicalToProof(s.x, s.y, transform) : { x: s.x, y: s.y };
    const age = Math.max(0, now - s.foundAt);
    const rad = Math.max(20, s.r - 1) * (age < 0.25 ? 1 + Math.sin((age / 0.25) * Math.PI) * 0.14 : 1);
    const bx = Math.max(14, Math.min(PLATE_W - 14, p.x + rad * 0.72));
    const by = Math.max(14, Math.min(PLATE_H - 14, p.y - rad * 0.68));
    if (s.status === 'found') {
      ring(ctx, p.x, p.y, rad, 'rgba(26,14,5,.78)', 6);
      ring(ctx, p.x, p.y, rad, '#f8d269', 3.2);
      ring(ctx, p.x, p.y, rad - 3.2, '#c83b28', 1.4);
      badge(ctx, bx, by, '#f2bf49', '#3c1e07', '#241205', String(s.foundOrder));
    } else if (s.status === 'dried') {
      ctx.setLineDash([6, 4]);
      ring(ctx, p.x, p.y, rad, 'rgba(30,8,8,.78)', 5.2);
      ring(ctx, p.x, p.y, rad, '#e04f43', 2.6);
      ctx.setLineDash([]);
      badge(ctx, bx, by, '#b92d25', '#ffe5d9', '#fff5ee', '✕');
    }
  }
  ctx.restore();
}

export function drawFindToasts(ctx, queue, side, transform, now) {
  if (side !== 'proof') return;
  ctx.save();
  for (let i = queue.length - 1; i >= 0; i -= 1) {
    const t = queue[i];
    const age = now - t.bornAt;
    if (age > t.life) {
      queue.splice(i, 1);
      continue;
    }
    const p = logicalToProof(t.x, t.y, transform);
    const cx = Math.max(145, Math.min(PLATE_W - 145, p.x));
    const cy = Math.max(66, Math.min(PLATE_H - 54, p.y - 34 - Math.min(20, age * 12)));
    ctx.globalAlpha = age > t.life - 0.5 ? Math.max(0, (t.life - age) / 0.5) : 1;

    const head = `+${t.points}  ×${t.streak} STREAK`;
    ctx.font = '800 14px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(20,12,4,.9)';
    ctx.strokeText(head, cx, cy - 13);
    ctx.fillStyle = '#ffe182';
    ctx.fillText(head, cx, cy - 13);

    ctx.font = '800 10px sans-serif';
    const tagW = ctx.measureText(t.kindLabel).width + 14;
    ctx.font = '700 11px sans-serif';
    const pillW = tagW + ctx.measureText(t.description).width + 22;

    drawPill(ctx, cx, cy + 11, pillW, 22, 11, 'rgba(22,16,12,.92)', '#e7bd63');
    drawPill(ctx, cx - pillW * 0.5 + 3 + tagW * 0.5, cy + 11, tagW, 16, 8, '#f2c155', null, t.kindLabel, '#241405');
    ctx.fillStyle = '#fff5df';
    ctx.font = '700 11px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(t.description, cx - pillW * 0.5 + tagW + 9, cy + 11.5);
  }
  ctx.restore();
}
