// Complete 144-plate Press Folio catalog: 8 Press Rooms x 18 Editions across 12 storybook worlds = 1,584 slips.

import { hashPlateSeed } from './seedRng.js';
import { PRESS_ROOMS, slipsForPlateSlot } from '../rules/pressRooms.js';
import { WORLD_ORDER } from '../scenes/sceneRegistry.js';

const WORLD_MOODS = ['dusk', 'daylight', 'amber', 'gaslamp', 'morning', 'daylight', 'twilight', 'rose', 'morning', 'twilight', 'golden', 'dusk'];
const CYCLE_MOODS = ['daylight', 'morning', 'golden', 'dusk', 'amber', 'rose', 'twilight', 'gaslamp'];
const EPITHETS = ['First Pull', 'Copper Edition', 'Vellum Proof', 'Harbor Folio', 'Gilt Margin', 'Evening Register', 'Broadsheet Cut', 'Royal Octavo', 'Chapbook Run', 'Master Block', 'Pressman Trial', 'Final Proof'];

export const FOLIO_PLATES = [];
export let TOTAL_VERIFIED_SLIPS = 0;

function buildCatalog() {
  const edCount = new Array(WORLD_ORDER.length).fill(0);
  let total = 0;
  for (let i = 0; i < 144; i += 1) {
    const roomIndex = Math.floor(i / 18);
    const slotInRoom = i % 18;
    const room = PRESS_ROOMS[roomIndex];
    const worldIndex = (i + (roomIndex === 2 || roomIndex === 3 ? 6 : 0)) % WORLD_ORDER.length;
    const world = WORLD_ORDER[worldIndex];
    const ed = edCount[worldIndex]++;
    const slipCount = slipsForPlateSlot(roomIndex, slotInRoom);
    total += slipCount;
    let mood = room.moodOverride || (ed % 3 === 0 ? WORLD_MOODS[worldIndex] : CYCLE_MOODS[(worldIndex + ed) % 8]);
    if (i === 66) mood = 'dusk';
    if (i === 87) mood = 'gaslamp';
    FOLIO_PLATES.push({
      index: i, number: i + 1, roomIndex, slotInRoom, room, worldIndex,
      worldId: world.id, title: world.title, location: world.location,
      editionLabel: EPITHETS[ed % 12], editionNum: ed + 1, slipCount, mood,
      culpritIndex: i === 66 ? 3 : i === 87 ? 2 : (i * 3 + roomIndex) % 4,
      seed: hashPlateSeed(worldIndex, ed, roomIndex * 31 + i),
    });
  }
  TOTAL_VERIFIED_SLIPS = total;
}

buildCatalog();
export const getPlateByNumber = (n) => FOLIO_PLATES[Math.max(0, Math.min(143, n - 1))];
