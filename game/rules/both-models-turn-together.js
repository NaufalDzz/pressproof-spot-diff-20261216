export function createTurntableMotion(deg = 35) {
  const r = (deg * Math.PI) / 180;
  return { currentYaw: r, targetYaw: r, isMirroredBench: false };
}

export function normalizeDegrees(r) {
  return Math.round((((r * 180) / Math.PI) % 360 + 360) % 360);
}

export function rotateBothModelsBy(m, deg) {
  m.targetYaw += (deg * Math.PI) / 180;
}

export function flipBothModelsToBack(m) {
  m.targetYaw += Math.PI;
}

export function snapBothModelsToDegrees(m, deg) {
  const r = (deg * Math.PI) / 180;
  m.currentYaw = r;
  m.targetYaw = r;
}

export function stepLockstepTurntables(m, dtSec, master, copy) {
  const dt = Math.min(0.05, Math.max(0.001, dtSec));
  const diff = m.targetYaw - m.currentYaw;
  m.currentYaw += diff * (1 - Math.exp(-15.5 * dt));
  if (Math.abs(diff) < 0.0004) m.currentYaw = m.targetYaw;
  const w = ((m.currentYaw % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  if (master) master.rotation.y = w;
  if (copy) {
    copy.rotation.y = m.isMirroredBench ? -w : w;
    copy.scale.x = m.isMirroredBench ? -1 : 1;
  }
  return normalizeDegrees(w);
}

export function isViewingBackSide(deg) {
  const d = ((deg % 360) + 360) % 360;
  return d >= 125 && d <= 295;
}
