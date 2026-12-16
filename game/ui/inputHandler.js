import { APPRENTICES } from '../rules/apprentices.js';

export function bindWorkshopInput(elements, actions) {
  let drag = null;

  function attachPane(paneEl, side) {
    paneEl.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) return;
      drag = { side, startX: ev.clientX, lastX: ev.clientX, moved: false };
      paneEl.setPointerCapture(ev.pointerId);
    });

    paneEl.addEventListener('pointermove', (ev) => {
      const r = paneEl.getBoundingClientRect();
      actions.onPointerHover(side, ev.clientX - r.left, ev.clientY - r.top);
      if (!drag || drag.side !== side) return;
      if (Math.abs(ev.clientX - drag.startX) > 7) drag.moved = true;
      if (drag.moved) {
        actions.onDragSpin((ev.clientX - drag.lastX) * 0.55);
        drag.lastX = ev.clientX;
      }
    });

    paneEl.addEventListener('pointerup', (ev) => {
      if (!drag || drag.side !== side) return;
      const wasDrag = drag.moved;
      drag = null;
      if (!wasDrag) {
        const r = paneEl.getBoundingClientRect();
        actions.onStageClick(side, ev.clientX - r.left, ev.clientY - r.top);
      }
    });

    paneEl.addEventListener('pointerleave', () => actions.onPointerLeave());
  }

  attachPane(elements.masterPane, 'master');
  attachPane(elements.copyPane, 'copy');

  window.addEventListener('keydown', (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const k = ev.key.toLowerCase();
    if (k === 'q' || k === 'arrowleft') {
      ev.preventDefault();
      actions.onStepSpin(-45);
    } else if (k === 'e' || k === 'arrowright') {
      ev.preventDefault();
      actions.onStepSpin(45);
    } else if (k === 'h') actions.onHint();
    else if (k === 'z' || k === 'l') actions.onToggleLoupe();
    else if (k === 'c') actions.onToggleCodex();
    else if (k === 'g') actions.onToggleGallery();
    else if (k === 'm') actions.onToggleMute();
    else if (k === 'r') actions.onResetAngle();
    else if (k === 'escape') actions.onCloseModals();
    else if (k >= '1' && k <= '4' && APPRENTICES[Number(k) - 1]) actions.onAccuse(APPRENTICES[Number(k) - 1].id);
  });
}
