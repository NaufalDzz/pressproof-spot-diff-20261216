import { setLoupePointer } from '../feel/optical-loupe-inspection.js';

export function bindKeyboardAndPointerControls(mPane, cPane, s, act) {
  let drag = false;
  let moved = false;
  let lastX = 0;

  for (const [el, side] of [[mPane, 'master'], [cPane, 'copy']]) {
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      drag = true;
      moved = false;
      lastX = e.clientX;
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', (e) => {
      if (s.loupe.enabled) setLoupePointer(s.loupe, e.clientX, e.clientY, el.getBoundingClientRect());
      if (!drag) return;
      const dx = e.clientX - lastX;
      if (Math.abs(dx) > 4) moved = true;
      if (moved) {
        act.rotateTurntablesBy(dx * 0.42);
        lastX = e.clientX;
      }
    });
    el.addEventListener('pointerup', (e) => {
      const r = el.getBoundingClientRect();
      const was = moved;
      drag = moved = false;
      if (!was) act.inspectStageClick(side, e.clientX - r.left, e.clientY - r.top, r.width, r.height);
    });
    el.addEventListener('wheel', (e) => {
      e.preventDefault();
      act.rotateTurntablesBy(e.deltaY > 0 ? 18 : -18);
    }, { passive: false });
  }

  const keys = {
    escape: () => act.closeAllModals(),
    q: () => act.rotateTurntablesBy(-45),
    arrowleft: () => act.rotateTurntablesBy(-45),
    e: () => act.rotateTurntablesBy(45),
    arrowright: () => act.rotateTurntablesBy(45),
    f: () => act.flipTurntables180(),
    h: () => act.triggerFireflyHint(),
    z: () => act.toggleOpticalLoupe(),
    l: () => act.toggleOpticalLoupe(),
    c: () => act.openCodexModal(),
    g: () => act.openGalleryModal(),
    r: () => act.reloadCurrentModel(),
    m: () => act.toggleAudioMute(),
  };

  window.addEventListener('keydown', (e) => keys[e.key.toLowerCase()]?.());
}
