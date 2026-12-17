export function createCelebrationState() {
  return { bursts: [], callout: null };
}

export function triggerFindCelebration(s, sl, pts, stk, now, persistent = false) {
  s.bursts.push({ slipId: sl.id, createdAt: now, durationMs: 950 });
  s.callout = {
    pointsText: `+${pts} ×${Math.max(1, stk)} STREAK`,
    subText: `${sl.kindMeta.badge} · ${sl.shortNote}`,
    createdAt: now,
    durationMs: persistent ? 999999 : 3400,
    persistent,
  };
}

export function drawFoundWaxRing(x, cx, cy, order, latest, now) {
  const r = 20 + (latest ? Math.sin(now * 0.008) * 1.8 : 0);
  x.save();
  Object.assign(x, { shadowColor: 'rgba(18,12,8,0.55)', shadowBlur: 7 });
  for (const [rad, lw, col] of [[r, 4.5, '#1562c7'], [r - 2.6, 1.8, '#fffaf0']]) {
    x.beginPath();
    x.arc(cx, cy, rad, 0, Math.PI * 2);
    x.lineWidth = lw;
    x.strokeStyle = col;
    x.stroke();
  }
  const bx = cx + r * 0.74;
  const by = cy - r * 0.74;
  x.beginPath();
  x.arc(bx, by, 10.5, 0, Math.PI * 2);
  Object.assign(x, { fillStyle: '#1562c7', lineWidth: 2, strokeStyle: '#f8d574' });
  x.fill();
  x.stroke();
  Object.assign(x, { fillStyle: '#fff', font: '900 12px Georgia,serif', textAlign: 'center', textBaseline: 'middle' });
  x.fillText(String(order), bx, by + 0.5);
  x.restore();
}

export function drawCelebrationBurstAndCallout(x, s, w, now, isForged) {
  if (!isForged || !s.callout) return;
  const c = s.callout;
  if (!c.persistent && now - c.createdAt > c.durationMs) {
    s.callout = null;
    return;
  }
  const px = w - 260;
  const py = 46;
  x.save();
  const g = x.createLinearGradient(px, py, px, py + 54);
  g.addColorStop(0, '#3a2415');
  g.addColorStop(1, '#23150c');
  Object.assign(x, { shadowColor: 'rgba(20,12,6,0.45)', shadowBlur: 12, shadowOffsetY: 3, fillStyle: g, strokeStyle: '#f6cf6e', lineWidth: 2.8 });
  x.beginPath();
  x.roundRect(px, py, 246, 54, 10);
  x.fill();
  x.stroke();
  Object.assign(x, { shadowBlur: 0, textAlign: 'center', textBaseline: 'middle', fillStyle: '#ffe484', font: '900 19px Georgia,serif' });
  x.fillText(c.pointsText, px + 123, py + 20);
  Object.assign(x, { fillStyle: '#fff7e2', font: '800 11.5px sans-serif' });
  x.fillText(c.subText, px + 123, py + 40);
  x.restore();
}
