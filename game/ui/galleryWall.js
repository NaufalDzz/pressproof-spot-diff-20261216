// Deep Emerald-Velvet 144-Plate Folio Gallery: 8 Press Rooms x 18 live-rendered color plate thumbnails.

import { FOLIO_PLATES } from '../core/plateCatalog.js';
import { PRESS_ROOMS } from '../rules/pressRooms.js';
import { renderPlateThumbnail } from '../scenes/sceneRegistry.js';
import { $, mk } from './proofLog.js';

export function createGalleryWall(onSelectPlate, onClose) {
  const overlay = $('gallery-overlay');
  const roomsBox = $('gallery-rooms');
  const thumbs = new Map();
  let built = false;

  function buildWall() {
    if (built) return;
    built = true;
    roomsBox.innerHTML = '';
    PRESS_ROOMS.forEach((room, r) => {
      const row = mk('div', 'gallery-row row');
      const meta = mk('div', 'gallery-room-meta col');
      meta.append(mk('span', 'gallery-room-name nw', `ROOM ${room.roman} · ${room.name}`), mk('span', 'gallery-room-rule', room.shortRule));
      const strip = mk('div', 'gallery-plates-strip');
      for (let slot = 0; slot < 18; slot += 1) {
        const plate = FOLIO_PLATES[r * 18 + slot];
        const btn = mk('button', 'plate-thumb-btn btn');
        btn.type = 'button';
        btn.title = `Plate ${plate.number}: ${plate.title} (${plate.slipCount} slips)`;
        const thumb = mk('canvas');
        thumb.width = 78;
        thumb.height = 68;
        renderPlateThumbnail(thumb, plate);
        const seal = mk('span', 'plate-thumb-seal hidden', '★');
        btn.append(thumb, mk('span', 'plate-thumb-num', String(plate.number)), seal);
        btn.addEventListener('click', () => onSelectPlate(plate.number));
        strip.appendChild(btn);
        thumbs.set(plate.number, { btn, seal });
      }
      row.append(meta, strip);
      roomsBox.appendChild(row);
    });
  }

  $('btn-close-gallery').addEventListener('click', onClose);

  return {
    show(state) {
      buildWall();
      for (const [num, entry] of thumbs.entries()) {
        entry.btn.classList.toggle('is-current', num === state.plateNumber);
        entry.seal.classList.toggle('hidden', !state.sealedPlates.has(num));
      }
      overlay.classList.remove('hidden');
    },
    hide: () => overlay.classList.add('hidden'),
  };
}
