export function createFireflyHintState() {
  return { active: false, slipId: null, requiresTurn: false, expiresAt: 0, createdAt: 0, label: 'FIREFLY HINT' };
}

export function activateFireflyHint(s, slips, now) {
  const unfound = slips.filter((x) => !x.found);
  if (!unfound.length) return null;
  const ch = unfound.find((x) => x.currentlyVisible) || unfound[0];
  Object.assign(s, {
    active: true, slipId: ch.id, requiresTurn: !ch.currentlyVisible,
    createdAt: now, expiresAt: now + 9500,
    label: ch.currentlyVisible ? '✦ FIREFLY HINT' : '↻ TURN [Q/E] · BACK SLIP',
  });
  return ch;
}

export function drawFireflyHintHalo(x, cx, cy, now, s, isForged) {
  if (!s.active) return;
  const ph = ((now - s.createdAt) % 2400) / 2400;
  const r = 38 + Math.sin(ph * Math.PI * 2) * 4;
  x.save();
  const g = x.createRadialGradient(cx, cy, 8, cx, cy, r + 16);
  g.addColorStop(0, 'rgba(255,232,118,0.34)');
  g.addColorStop(0.65, 'rgba(255,205,65,0.16)');
  g.addColorStop(1, 'rgba(255,190,40,0)');
  x.fillStyle = g;
  x.beginPath();
  x.arc(cx, cy, r + 16, 0, Math.PI * 2);
  x.fill();

  x.setLineDash([7, 5]);
  Object.assign(x, { lineDashOffset: -ph * 36, lineWidth: 3.2, strokeStyle: '#ffdf5e', shadowColor: 'rgba(42,24,6,0.85)', shadowBlur: 6 });
  x.beginPath();
  x.arc(cx, cy, r, 0, Math.PI * 2);
  x.stroke();
  x.setLineDash([]);

  x.fillStyle = '#fff9c4';
  for (let i = 0; i < 4; i++) {
    const a = ph * Math.PI * 2 + (i * Math.PI) / 2;
    x.beginPath();
    x.arc(cx + Math.cos(a) * (r + 3), cy + Math.sin(a) * (r + 3), 4.2, 0, Math.PI * 2);
    x.fill();
  }

  if (isForged) {
    const py = Math.max(46, cy - r - 30);
    Object.assign(x, { fillStyle: '#2d1d12', strokeStyle: '#ffd966', lineWidth: 2 });
    x.beginPath();
    x.roundRect(cx - 66, py, 132, 24, 6);
    x.fill();
    x.stroke();
    Object.assign(x, { fillStyle: '#ffe994', font: '900 11.5px sans-serif', textAlign: 'center', textBaseline: 'middle' });
    x.fillText(s.label, cx, py + 12.5);
  }
  x.restore();
}
