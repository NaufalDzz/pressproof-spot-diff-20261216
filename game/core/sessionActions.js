import { triggerFireflyHint } from '../feel/fireflyHintBeam.js';
import { findClickedSlip } from '../rules/raycastAndVisibility.js';

export function createWorkshopActions({ session, stage, foley, getLastVis, openGallery, updateModals }) {
  const s = session.state;
  return {
    onStepSpin(delta) {
      session.spinBy(delta);
      foley.playRatchet();
    },
    onDragSpin: (delta) => session.spinBy(delta),
    onPointerHover(side, x, y) {
      if (!s.loupeActive) return;
      const mir = Boolean(s.model.tier.mirrored);
      s.loupePos = { x: side === 'copy' && mir ? stage.getSize().width - x : x, y };
    },
    onPointerLeave() {
      if (!s.shotMode) s.loupePos = null;
    },
    onStageClick(side, x, y) {
      const lastVis = getLastVis();
      if (!lastVis || s.verdictOpen) return;
      const vis = side === 'copy' ? lastVis.copyVis.states : lastVis.masterVis.states;
      const { hit, blockedBackSlip } = findClickedSlip(x, y, s.model.slips, vis, s.foundIds, 38);
      if (hit) {
        const pts = session.recordFind(hit, hit.backSide);
        foley.playFound(s.streak);
        s.burst = { x: stage.getSize().width - 114, y: 74, life: 1.75, headline: `+${pts} ×${s.streak} STREAK`, subline: hit.description };
        if (s.foundIds.size === s.model.totalSlips) s.duskBannerText = 'ALL SLIPS SEALED — CLICK THE GUILTY APPRENTICE BELOW!';
      } else if (blockedBackSlip) {
        session.spinBy(180);
        foley.playRatchet();
      } else {
        session.recordWrongTap(x, y, side);
        foley.playWrong();
      }
    },
    onHint() {
      const lv = getLastVis();
      if (lv) triggerFireflyHint(session, lv.copyVis.states, foley);
    },
    onToggleLoupe() {
      s.loupeActive = !s.loupeActive;
    },
    onToggleCodex() {
      s.codexOpen = !s.codexOpen;
      s.galleryOpen = false;
      updateModals();
    },
    onToggleGallery: () => openGallery(true),
    onToggleMute: () => foley.toggleMute(),
    onResetAngle() {
      s.targetAngleDeg = 35;
    },
    onCloseModals() {
      s.verdictOpen = false;
      s.codexOpen = false;
      s.galleryOpen = false;
      updateModals();
    },
    onAccuse(id) {
      session.accuse(id);
      foley.playStamp();
      updateModals();
    },
  };
}
