export function createOpticalLoupeState() {
  return { enabled: false, normX: 0.5, normY: 0.5, radiusCss: 86, zoomFactor: 2.5, pinnedLabel: '2.5× LOUPE' };
}

export function setLoupePointer(l, cx, cy, r) {
  if (!r || r.width <= 0 || r.height <= 0) return;
  l.normX = Math.max(0.08, Math.min(0.92, (cx - r.left) / r.width));
  l.normY = Math.max(0.1, Math.min(0.9, (cy - r.top) / r.height));
}

function ring(x, cx, cy, r, lw, col) {
  x.beginPath();
  x.arc(cx, cy, r, 0, Math.PI * 2);
  x.lineWidth = lw;
  x.strokeStyle = col;
  x.stroke();
}

export function drawOpticalLoupeLens(x, gl, w, h, l) {
  if (!l.enabled || !gl) return;
  const cx = l.normX * w;
  const cy = l.normY * h;
  const r = l.radiusCss;
  const cw = (r * 2 * (gl.width / Math.max(1, w))) / l.zoomFactor;
  const ch = (r * 2 * (gl.height / Math.max(1, h))) / l.zoomFactor;
  const sx = Math.max(0, Math.min(gl.width - cw, l.normX * gl.width - cw / 2));
  const sy = Math.max(0, Math.min(gl.height - ch, l.normY * gl.height - ch / 2));

  x.save();
  Object.assign(x, { shadowColor: 'rgba(20,11,5,0.58)', shadowBlur: 16, shadowOffsetY: 5, fillStyle: '#332012' });
  x.beginPath();
  x.arc(cx, cy, r + 5, 0, Math.PI * 2);
  x.fill();
  x.restore();

  x.save();
  x.beginPath();
  x.arc(cx, cy, r, 0, Math.PI * 2);
  x.clip();
  x.drawImage(gl, sx, sy, cw, ch, cx - r, cy - r, r * 2, r * 2);
  const g = x.createRadialGradient(cx - r * 0.35, cy - r * 0.35, 6, cx, cy, r);
  g.addColorStop(0, 'rgba(255,255,245,0.2)');
  g.addColorStop(0.55, 'rgba(255,255,255,0)');
  g.addColorStop(1, 'rgba(30,18,8,0.22)');
  x.fillStyle = g;
  x.fillRect(cx - r, cy - r, r * 2, r * 2);
  Object.assign(x, { strokeStyle: 'rgba(255,232,160,0.52)', lineWidth: 1.25 });
  x.beginPath();
  x.moveTo(cx - 10, cy);
  x.lineTo(cx + 10, cy);
  x.moveTo(cx, cy - 10);
  x.lineTo(cx, cy + 10);
  x.stroke();
  x.restore();

  x.save();
  ring(x, cx, cy, r + 2, 6, '#d9a441');
  ring(x, cx, cy, r + 5.5, 2.5, '#2d1d12');
  const ty = Math.min(h - 28, cy + r - 8);
  Object.assign(x, { fillStyle: '#2d1d12', strokeStyle: '#f5cf74', lineWidth: 2 });
  x.beginPath();
  x.roundRect(cx - 43, ty, 86, 22, 11);
  x.fill();
  x.stroke();
  Object.assign(x, { fillStyle: '#ffe99e', font: '900 11.5px sans-serif', textAlign: 'center', textBaseline: 'middle' });
  x.fillText(l.pinnedLabel, cx, ty + 11.5);
  x.restore();
}
