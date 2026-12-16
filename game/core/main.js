import { createAudioFoley } from './audioFoley.js';
import { getModelCatalog } from './modelCatalog.js';
import { createWorkshopActions } from './sessionActions.js';
import { createSessionState } from './sessionState.js';
import { applyShotPreset } from './shotPresets.js';
import { createSundialColumn } from '../feel/sundialColumn.js';
import { renderGallerySnapshots } from '../stage/galleryRenderer.js';
import { createTwinStage } from '../stage/twinStage.js';
import { createApprenticeTray } from '../ui/apprenticeTray.js';
import { createCodexModal } from '../ui/codexModal.js';
import { createFindStrip } from '../ui/findStrip.js';
import { createGalleryModal } from '../ui/galleryModal.js';
import { bindWorkshopInput } from '../ui/inputHandler.js';
import { getWorkshopElements, renderStageOverlays, syncFxCanvases, updateStageBadges } from '../ui/stageHud.js';
import { createTopHeader } from '../ui/topHeader.js';
import { createVerdictSheet } from '../ui/verdictSheet.js';

const catalog = getModelCatalog();
const session = createSessionState(catalog);
const st = session.state;
const foley = createAudioFoley();
const els = getWorkshopElements();
const stage = createTwinStage(els.masterGl, els.copyGl);

let lastVis = null;
let galleryThumbs = null;
let animTime = 1.4;
let lastFrameMs = performance.now();

function updateModals() {
  verdictSheet.render(st, session.getVerdictSummary());
  codexModal.render(st);
  galleryModal.render(st, galleryThumbs);
}

function loadAndMount(num) {
  const m = session.loadModel(num);
  stage.loadModel(m);
  els.copyBadge.textContent = m.tier.mirrored ? 'FORGED COPY · MIRRORED' : 'FORGED COPY';
  updateModals();
}

function openGallery(toggle) {
  if (!galleryThumbs) galleryThumbs = renderGallerySnapshots(stage.textures);
  st.galleryOpen = toggle ? !st.galleryOpen : true;
  st.codexOpen = false;
  updateModals();
}

const actions = createWorkshopActions({ session, stage, foley, getLastVis: () => lastVis, openGallery, updateModals });
const topHeader = createTopHeader(els.header, () => {
  actions.onToggleMute();
  topHeader.render(st, foley.isMuted());
});
const sundialCol = createSundialColumn(els.sundial, (d) => {
  actions.onStepSpin(d);
  sundialCol.render(st);
});
const findStrip = createFindStrip(els.findStrip);

const tray = createApprenticeTray(els.tray, {
  onAccuse: (id) => actions.onAccuse(id),
  onTool(tool) {
    if (tool === 'spin') actions.onStepSpin(90);
    else if (tool === 'hint') actions.onHint();
    else if (tool === 'loupe') actions.onToggleLoupe();
    else if (tool === 'codex') actions.onToggleCodex();
    else if (tool === 'gallery') actions.onToggleGallery();
    tray.render(st, session.getEvidencePips());
  },
});

const verdictSheet = createVerdictSheet(els.verdict, catalog, {
  onAction(a) {
    if (a === 'next') loadAndMount((st.model.number % catalog.totalModels) + 1);
    else if (a === 'replay') loadAndMount(st.model.number);
    else if (a === 'gallery') {
      st.verdictOpen = false;
      openGallery(false);
    } else actions.onCloseModals();
  },
});

const codexModal = createCodexModal(els.codex, catalog, () => actions.onCloseModals());
const galleryModal = createGalleryModal(els.gallery, catalog, {
  onClose: () => actions.onCloseModals(),
  onFilterTier(id) {
    st.galleryTierFilter = id;
    updateModals();
  },
  onSelectModel(num) {
    st.galleryOpen = false;
    loadAndMount(num);
  },
});

bindWorkshopInput(els, actions);

function frameLoop(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameMs) / 1000));
  lastFrameMs = now;
  if (!st.frozenClock) animTime += dt;
  session.tick(dt);
  const wobble = st.wobbleTimer > 0 ? Math.sin(st.wobbleTimer * 52) * 3.5 : 0;
  lastVis = stage.renderFrame({ angleDeg: st.angleDeg, sunPhase: st.sunPhase, animTimeSec: animTime, wobbleOffset: wobble });
  if (lastVis) {
    renderStageOverlays(els, st, lastVis, animTime);
    updateStageBadges(els, st, lastVis);
    topHeader.render(st, foley.isMuted());
    sundialCol.render(st);
    findStrip.render(st);
    tray.render(st, session.getEvidencePips());
  }
  window.__SPINWRIGHT_READY__ = true;
  requestAnimationFrame(frameLoop);
}

function syncAll() {
  stage.resize();
  const s = stage.getSize();
  syncFxCanvases(els.masterFx, els.copyFx, s.width, s.height);
}

window.addEventListener('resize', syncAll);
syncAll();
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) {
  applyShotPreset({ shot, session, stage, loadAndMount, onGalleryThumbs: (t) => (galleryThumbs = t), updateModals });
} else {
  loadAndMount(61);
}
requestAnimationFrame(frameLoop);
