// 8 escalating Press Rooms spanning all 144 plates (18 plates per room, 1,584 total slips).

const ROOM_SPECS = [
  ['I', 'Daylight Proofing', '8 slips · Crisp daylight plates', 8, 8, 135, 'normal', false, 0, null, ''],
  ['II', 'Fine Engraving', '9 slips · Finer detail & loupe craft', 9, 9, 135, 'normal', false, 0, null, ''],
  ['III', 'Woodblock Mirror', '10 slips · Horizontal mirror proof', 10, 10, 145, 'mirror', false, 0, null, 'is-mirror'],
  ['IV', 'Mirror Ink Press', '10 slips · Mirror + Live Ink Roller', 10, 10, 150, 'mirror', true, 16, null, 'is-roller'],
  ['V', 'Gaslamp Night Run', '11 slips · Twilight & gaslamp glow', 11, 11, 150, 'normal', false, 0, 'gaslamp', ''],
  ['VI', 'Inverted Galley', '12 slips · 180° inverted proof', 12, 12, 165, 'inverted', false, 0, null, 'is-mirror'],
  ['VII', 'Four-Color Register', '13 slips · Ink Roller + fine register', 13, 13, 170, 'normal', true, 15, null, 'is-roller'],
  ['VIII', "Master's Folio", '14–16 slips · Mirror + Ink Roller', 14, 16, 195, 'mirror', true, 14, null, 'is-roller'],
];

export const PRESS_ROOMS = ROOM_SPECS.map(([roman, name, shortRule, slipsMin, slipsMax, timeLimit, transform, inkRoller, rollerCycle, moodOverride, badgeClass], idx) => ({
  id: `room-${idx + 1}`, roman, name, shortRule, slipsMin, slipsMax, timeLimit,
  transform, inkRoller, rollerCycle, moodOverride, badgeClass, platesCount: 18,
}));

export const getRoomByIndex = (i) => PRESS_ROOMS[Math.max(0, Math.min(7, i))];

export function slipsForPlateSlot(roomIndex, slotInRoom) {
  const room = getRoomByIndex(roomIndex);
  return room.slipsMin === room.slipsMax ? room.slipsMin : (slotInRoom < 9 ? room.slipsMin : room.slipsMax);
}
