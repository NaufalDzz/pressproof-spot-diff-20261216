// Mouse interactions on twin canvases, full keyboard shortcuts (H/Z/F/C/G/R/N/M/Esc), and viewport scaling.

import { canvasEventToPlatePoint } from '../rules/hitTest.js';
import { $ } from './proofLog.js';

export function bindInputControls(masterCanvas, proofCanvas, actions) {
  const wire = (canvas, side) => {
    canvas.addEventListener('click', (e) => {
      const pt = canvasEventToPlatePoint(canvas, e.clientX, e.clientY);
      actions.onPlateClick(side, pt.x, pt.y);
    });
    canvas.addEventListener('mousemove', (e) => {
      const pt = canvasEventToPlatePoint(canvas, e.clientX, e.clientY);
      actions.onPlateHover(side, pt.x, pt.y, true);
    });
    canvas.addEventListener('mouseleave', () => actions.onPlateHover(side, 300, 260, false));
  };
  wire(masterCanvas, 'master');
  wire(proofCanvas, 'proof');

  const buttons = [
    ['btn-lantern', actions.onLantern],
    ['btn-loupe', actions.onToggleLoupe],
    ['btn-blink', actions.onRegisterBlink],
    ['btn-codex', actions.onToggleCodex],
    ['btn-gallery', actions.onToggleGallery],
    ['btn-mute', actions.onToggleMute],
  ];
  for (const [id, fn] of buttons) $(id).addEventListener('click', fn);

  const keys = {
    h: actions.onLantern, z: actions.onToggleLoupe, l: actions.onToggleLoupe,
    f: actions.onRegisterBlink, c: actions.onToggleCodex, g: actions.onToggleGallery,
    r: actions.onReplayPlate, n: actions.onNextPlate, m: actions.onToggleMute, escape: actions.onCloseOverlays,
  };
  window.addEventListener('keydown', (e) => keys[e.key.toLowerCase()]?.());

  const fitViewport = () => {
    const root = $('viewport-root');
    if (!root) return;
    const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 800);
    const ox = (window.innerWidth - 1280 * scale) * 0.5;
    const oy = (window.innerHeight - 800 * scale) * 0.5;
    root.style.transform = `translate(${ox.toFixed(1)}px, ${oy.toFixed(1)}px) scale(${scale.toFixed(4)})`;
  };
  window.addEventListener('resize', fitViewport);
  fitViewport();
}
