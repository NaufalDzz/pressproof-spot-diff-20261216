export function drawWrongClickPuff(ctx, puff, side) {
  if (!puff || puff.side !== side || puff.life <= 0) return;
  const alpha = Math.min(1, puff.life / 0.45);
  const rise = (1.1 - puff.life) * 24;
  const x = puff.x;
  const y = puff.y - rise;

  ctx.save();
  ctx.globalAlpha = alpha;

  for (let i = 0; i < 6; i += 1) {
    const ang = (i / 6) * Math.PI * 2 + 0.35;
    const dist = 24 + (1.1 - puff.life) * 18;
    ctx.fillStyle = 'rgba(186, 48, 38, 0.55)';
    ctx.beginPath();
    ctx.arc(x + Math.cos(ang) * dist, y + Math.sin(ang) * dist, 3.8, 0, Math.PI * 2);
    ctx.fill();
  }

  const w = 86;
  const h = 32;
  ctx.fillStyle = '#c43226';
  ctx.strokeStyle = '#fff0d8';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fffaf0';
  ctx.font = 'bold 15.5px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(puff.text || '× -5s', x, y + 0.5);
  ctx.restore();
}
