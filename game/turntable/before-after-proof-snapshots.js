import { snapBothModelsToDegrees, stepLockstepTurntables } from '../rules/both-models-turn-together.js';
import { projectSlipToScreen } from '../rules/slips-hide-round-the-back.js';

function cropAround(src, nx, ny, zoom = 2.5, w = 196, h = 144) {
  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const x = out.getContext('2d');
  const ch = Math.min(src.height, src.height / zoom);
  const cw = Math.min(src.width, ch * (w / h));
  const cx = Math.max(cw / 2, Math.min(src.width - cw / 2, nx * src.width));
  const cy = Math.max(ch / 2, Math.min(src.height - ch / 2, ny * src.height));
  x.drawImage(src, cx - cw / 2, cy - ch / 2, cw, ch, 0, 0, w, h);
  x.strokeStyle = 'rgba(255,224,128,0.72)';
  x.lineWidth = 2;
  x.strokeRect(1, 1, w - 2, h - 2);
  return out.toDataURL('image/jpeg', 0.88);
}

function selectSix(slips) {
  const out = [];
  const seen = new Set();
  const add = (pool, cap) => {
    for (const s of pool) {
      if (out.length >= cap) break;
      if (seen.has(s.kind)) continue;
      out.push(s);
      seen.add(s.kind);
    }
  };
  add(slips.filter((s) => s.hemisphere !== 'back'), 4);
  add(slips.filter((s) => s.hemisphere === 'back'), 6);
  for (const s of slips) if (out.length < 6 && !out.includes(s)) out.push(s);
  return out.slice(0, 6);
}

export function captureSixBeforeAfterProofCards(st, motion, slips) {
  const sv = { yaw: motion.currentYaw, target: motion.targetYaw, mirror: motion.isMirroredBench };
  motion.isMirroredBench = false;
  const cards = [];
  const snap = (pane, s, z, dy = 0) => {
    const p = projectSlipToScreen(s, pane.turntableRoot, pane.camera, pane.widthCss, pane.heightCss);
    return cropAround(pane.glCanvas, p.x / Math.max(1, pane.widthCss), p.y / Math.max(1, pane.heightCss) + dy, z);
  };

  for (const s of selectSix(slips)) {
    const sh = s.kind === 'shutters-shut';
    snapBothModelsToDegrees(motion, sh ? 185 : s.hemisphere === 'back' ? 215 : 35);
    stepLockstepTurntables(motion, 0.016, st.master.turntableRoot, st.copy.turntableRoot);
    st.setLighting(0.28, false);
    st.renderBoth();
    const z = sh ? 3.55 : s.hemisphere === 'back' ? 2.35 : 2.55;
    const dy = sh ? 0.048 : 0;
    cards.push({
      slipId: s.id, badge: s.kindMeta.badge, color: s.kindMeta.color, caption: s.note,
      masterImg: snap(st.master, s, z, dy), copyImg: snap(st.copy, s, z, dy),
    });
  }

  Object.assign(motion, { currentYaw: sv.yaw, targetYaw: sv.target, isMirroredBench: sv.mirror });
  stepLockstepTurntables(motion, 0.016, st.master.turntableRoot, st.copy.turntableRoot);
  st.renderBoth();
  return cards;
}
