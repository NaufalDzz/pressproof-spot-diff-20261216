export function drawCelebrationBurst(ctx, burst, viewWidth) {
  if (!burst || burst.life <= 0) return;
  const alpha = Math.min(1, burst.life / 0.45);
  const cx = Math.min(viewWidth - 118, Math.max(118, burst.x));
  const cy = Math.max(54, burst.y);

  ctx.save();
  ctx.globalAlpha = alpha;

  for (let i = 0; i < 8; i += 1) {
    const ang = (i / 8) * Math.PI * 2 + burst.life * 1.4;
    const rx = cx + Math.cos(ang) * 78;
    const ry = cy + Math.sin(ang) * 28;
    ctx.fillStyle = i % 2 === 0 ? '#f6cf65' : '#fff6d6';
    ctx.beginPath();
    ctx.arc(rx, ry, i % 2 === 0 ? 3.5 : 2.3, 0, Math.PI * 2);
    ctx.fill();
  }

  const w = 178;
  const h = 44;
  ctx.fillStyle = 'rgba(46, 26, 12, 0.94)';
  ctx.strokeStyle = '#f0c054';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffe07a';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(burst.headline, cx, cy - 6);

  ctx.fillStyle = '#f5ead4';
  ctx.font = '600 10.5px Georgia, serif';
  ctx.fillText(burst.subline, cx, cy + 12);
  ctx.restore();
}
