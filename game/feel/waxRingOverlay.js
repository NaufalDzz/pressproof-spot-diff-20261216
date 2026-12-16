export function drawWaxRings(ctx, foundOrder, visMap) {
  for (let i = 0; i < foundOrder.length; i += 1) {
    const vis = visMap.get(foundOrder[i].id);
    if (!vis || vis.roundBack) continue;
    const r = 25;
    ctx.save();
    for (const [dr, col, lw] of [[3, 'rgba(42,22,10,0.58)', 6], [0, '#f2c14e', 3.8], [-3, '#b9362c', 1.6]]) {
      ctx.beginPath();
      ctx.arc(vis.x, vis.y, r + dr, 0, Math.PI * 2);
      ctx.strokeStyle = col;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
    const bx = vis.x + r * 0.72;
    const by = vis.y - r * 0.72;
    ctx.fillStyle = '#b9362c';
    ctx.beginPath();
    ctx.arc(bx, by, 10.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#fae6b1';
    ctx.stroke();
    ctx.fillStyle = '#fff9ec';
    ctx.font = 'bold 11.5px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), bx, by + 0.5);
    ctx.restore();
  }
}
