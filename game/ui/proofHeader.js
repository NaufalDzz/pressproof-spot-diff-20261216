// Slim 44px top press-desk header: Press Room badge, plate title, streak, score, countdown timer, mute toggle.

import { formatClock, formatNumber } from '../rules/streakScoring.js';
import { isAudioMuted } from '../core/audioChimes.js';
import { $ } from './proofLog.js';

export function createProofHeader() {
  return {
    roomBadge: $('room-badge'), plateTitle: $('plate-title'), plateMeta: $('plate-meta'),
    streakPill: $('streak-pill'), scoreValue: $('score-value'), timerGroup: $('timer-group'),
    timerValue: $('timer-value'), muteBtn: $('btn-mute'),
  };
}

export function syncProofHeader(ui, state) {
  const { plate } = state;
  const { room } = plate;
  ui.roomBadge.textContent = `ROOM ${room.roman} · ${room.name}`;
  ui.roomBadge.className = `room-badge pill bold ${room.badgeClass || ''}`.trim();
  ui.plateTitle.textContent = `"${plate.title}"`;
  ui.plateMeta.textContent = `Plate ${plate.number} of 144 · ${plate.location}`;
  ui.streakPill.textContent = `×${state.streak} STREAK`;
  ui.scoreValue.textContent = formatNumber(state.score);
  ui.timerValue.textContent = formatClock(state.timeLeft);
  ui.timerGroup.classList.toggle('is-urgent', state.timeLeft <= 30);
  if (ui.muteBtn) ui.muteBtn.textContent = isAudioMuted() ? '✕' : '♪';
}
