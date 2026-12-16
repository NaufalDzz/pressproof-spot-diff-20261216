export function triggerFireflyHint(session, visMap, foley) {
  const { state } = session;
  if (state.hintsLeft <= 0) return null;
  const unfound = state.model.slips.filter((s) => !state.foundIds.has(s.id));
  if (unfound.length === 0) return null;
  const target = unfound.find((s) => !visMap.get(s.id)?.roundBack) || unfound[0];
  state.hintsLeft -= 1;
  state.fireflySlipId = target.id;
  state.fireflyTimer = 8.5;
  if (visMap.get(target.id)?.roundBack) session.spinBy(180);
  if (foley) foley.playFirefly();
  return target;
}

export function drawFireflyHint(c, slipId, visMap, timeSec, showTag) {
  const vis = slipId ? visMap.get(slipId) : null;
  if (!vis || vis.roundBack) return;
  const r = 37 * (1 + Math.sin(timeSec * 4.2) * 0.07);
  c.save();

  const glow = c.createRadialGradient(vis.x, vis.y, r * 0.55, vis.x, vis.y, r * 1.42);
  glow.addColorStop(0, 'rgba(255,206,66,0)');
  glow.addColorStop(0.58, 'rgba(255,196,46,.28)');
  glow.addColorStop(1, 'rgba(218,126,20,0)');
  c.fillStyle = glow;
  c.beginPath();
  c.arc(vis.x, vis.y, r * 1.45, 0, Math.PI * 2);
  c.fill();

  c.strokeStyle = 'rgba(54,28,10,.72)';
  c.lineWidth = 6.5;
  c.beginPath();
  c.arc(vis.x, vis.y, r, 0, Math.PI * 2);
  c.stroke();

  c.setLineDash([8, 5]);
  c.lineDashOffset = -timeSec * 22;
  c.strokeStyle = '#ffcf40';
  c.lineWidth = 3.2;
  c.beginPath();
  c.arc(vis.x, vis.y, r, 0, Math.PI * 2);
  c.stroke();
  c.setLineDash([]);

  for (let i = 0; i < 3; i += 1) {
    const a = timeSec * 2.1 + (i * Math.PI * 2) / 3;
    c.fillStyle = '#fff5bd';
    c.strokeStyle = '#5c310e';
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(vis.x + Math.cos(a) * r, vis.y + Math.sin(a) * r, 4.8 - i * 0.6, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  }

  if (showTag) {
    const ty = Math.max(10, vis.y - r - 26);
    c.fillStyle = '#3b210d';
    c.strokeStyle = '#f5c74c';
    c.lineWidth = 1.8;
    c.beginPath();
    c.roundRect(vis.x - 54, ty, 108, 22, 11);
    c.fill();
    c.stroke();
    c.fillStyle = '#ffe99e';
    c.font = 'bold 10.5px Georgia, serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('✦ FIREFLY HINT', vis.x, ty + 11.5);
  }
  c.restore();
}
