export function drawOpticalLoupe(c, gl, pos, vw, vh, mirrored, label) {
  if (!pos || !gl) return;
  const r = 66;
  const cx = mirrored ? vw - pos.x : pos.x;
  const cy = pos.y;
  const sx = gl.width / vw;
  const sy = gl.height / vh;
  const srcW = (r * 2 * sx) / 2.5;
  const srcH = (r * 2 * sy) / 2.5;

  c.save();
  c.beginPath();
  c.arc(cx, cy, r + 7, 0, Math.PI * 2);
  c.fillStyle = 'rgba(32,18,8,.45)';
  c.fill();

  c.beginPath();
  c.arc(cx, cy, r, 0, Math.PI * 2);
  c.clip();

  c.save();
  if (mirrored) {
    c.translate(cx * 2, 0);
    c.scale(-1, 1);
  }
  c.drawImage(gl, pos.x * sx - srcW / 2, pos.y * sy - srcH / 2, srcW, srcH, cx - r, cy - r, r * 2, r * 2);
  c.restore();

  const g = c.createRadialGradient(cx - 22, cy - 24, 4, cx, cy, r);
  g.addColorStop(0, 'rgba(255,252,240,.2)');
  g.addColorStop(0.55, 'rgba(255,252,240,0)');
  g.addColorStop(1, 'rgba(30,16,6,.25)');
  c.fillStyle = g;
  c.fillRect(cx - r, cy - r, r * 2, r * 2);

  c.strokeStyle = 'rgba(244,206,114,.55)';
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(cx - 14, cy);
  c.lineTo(cx + 14, cy);
  c.moveTo(cx, cy - 14);
  c.lineTo(cx, cy + 14);
  c.stroke();
  c.restore();

  c.save();
  c.beginPath();
  c.arc(cx, cy, r, 0, Math.PI * 2);
  c.strokeStyle = '#3b220d';
  c.lineWidth = 8;
  c.stroke();
  c.strokeStyle = '#e5b85c';
  c.lineWidth = 4.2;
  c.stroke();

  if (label) {
    const by = cy + r + 6;
    c.fillStyle = '#3a2210';
    c.strokeStyle = '#e5b85c';
    c.lineWidth = 1.6;
    c.beginPath();
    c.roundRect(cx - 48, by, 96, 21, 10);
    c.fill();
    c.stroke();
    c.fillStyle = '#fce8b2';
    c.font = 'bold 10.5px Georgia, serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(label, cx, by + 11);
  }
  c.restore();
}
