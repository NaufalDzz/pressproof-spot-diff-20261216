export function createWrongClickState() {
  return { puffs: [], shakeUntil: 0 };
}

export function triggerWrongClickFeedback(s, paneSide, normX, normY, now, persistent = false) {
  s.puffs.push({ paneSide, normX, normY, createdAt: now, durationMs: persistent ? 999999 : 1400, persistent });
  if (s.puffs.length > 5) s.puffs.shift();
  s.shakeUntil = now + 260;
}

export function drawWrongClickPuffs(x, s, side, w, h, now) {
  s.puffs = s.puffs.filter((p) => p.persistent || now - p.createdAt < p.durationMs);
  for (const pf of s.puffs) {
    if (pf.paneSide !== side) continue;
    const prog = pf.persistent ? 0.32 : Math.min(1, (now - pf.createdAt) / pf.durationMs);
    const cx = pf.normX * w;
    const cy = pf.normY * h;
    const r = 22 + prog * 14;
    x.save();
    x.globalAlpha = pf.persistent ? 0.96 : Math.max(0, 1 - prog * 0.85);
    x.beginPath();
    x.arc(cx, cy, r, 0, Math.PI * 2);
    Object.assign(x, { fillStyle: 'rgba(196,36,30,0.24)', lineWidth: 3.5, strokeStyle: '#ff4b42' });
    x.fill();
    x.stroke();

    x.beginPath();
    x.arc(cx, cy, r + 6, 0, Math.PI * 2);
    x.setLineDash([5, 5]);
    Object.assign(x, { lineWidth: 2, strokeStyle: '#ffd5cf' });
    x.stroke();
    x.setLineDash([]);

    Object.assign(x, { strokeStyle: '#fff5f2', lineWidth: 4, lineCap: 'round' });
    x.beginPath();
    x.moveTo(cx - 9, cy - 9);
    x.lineTo(cx + 9, cy + 9);
    x.moveTo(cx + 9, cy - 9);
    x.lineTo(cx - 9, cy + 9);
    x.stroke();

    const py = Math.max(46, cy - r - 28);
    Object.assign(x, { fillStyle: '#b91f1a', strokeStyle: '#fff3d6', lineWidth: 2 });
    x.beginPath();
    x.roundRect(cx - 36, py, 72, 24, 12);
    x.fill();
    x.stroke();
    Object.assign(x, { fillStyle: '#fff', font: '900 12.5px sans-serif', textAlign: 'center', textBaseline: 'middle' });
    x.fillText('× -5s', cx, py + 12.5);
    x.restore();
  }
}
