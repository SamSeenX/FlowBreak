import state from './state.js';
import { initAudio, playChime } from './audio.js';
import { saveStats } from './storage.js';
import { updateUI, updateStatsUI, getRandomQuote, getTargetInfo, isWorkDayOver } from './ui.js';
import { triggerNotification, requestPermission } from './notifications.js';

function handleIntervalComplete() {
  initAudio();
  const targetMsgEl = document.getElementById('target-msg');
  const quoteBox = document.getElementById('quote-box');
  const missionInput = document.getElementById('mission-input');

  if (state.currentMode === 'FOCUS') {
    playChime(true);
    state.stats.points += 1;
    state.stats.dailyCount += 1;
    saveStats();
    updateStatsUI();

    const missionText = missionInput ? missionInput.value.trim() : '';
    triggerNotification(
      `Great job! You completed a ${state.settings.focusInterval} min session.${missionText ? ' Mission accomplished: ' + missionText : ''} Time for a short break.`,
      'Focus Complete!',
    );

    state.currentMode = 'BREAK';
    state.timeLeft = state.settings.breakInterval * 60;
  } else {
    playChime(false);
    triggerNotification(
      "Break is over. Let's get back to work!",
      'Break Complete!',
    );

    state.currentMode = 'FOCUS';
    state.timeLeft = state.settings.focusInterval * 60;
    if (quoteBox) quoteBox.textContent = `"${getRandomQuote()}"`;
  }

  // Auto-continue logic
  if (isWorkDayOver()) {
    state.isRunning = false;
    state.endTime = null;
  } else {
    state.endTime = Date.now() + state.timeLeft * 1000;
  }

  // Attempt to focus window (browsers may restrict this, but notification click usually works)
  window.focus();

  updateUI();
  if (targetMsgEl) targetMsgEl.textContent = getTargetInfo();
}

function timerLoop() {
  if (!state.isRunning || !state.endTime) return;
  const now = Date.now();
  const remaining = Math.round((state.endTime - now) / 1000);

  if (remaining <= 0) {
    handleIntervalComplete();
  } else {
    state.timeLeft = remaining;
    updateUI();
  }
}

export function toggleTimer() {
  initAudio();
  const quoteBox = document.getElementById('quote-box');

  if (!state.isRunning) {
    if (Notification.permission !== 'granted') requestPermission();
    if (
      state.currentMode === 'FOCUS' &&
      state.timeLeft === state.settings.focusInterval * 60
    ) {
      if (quoteBox) quoteBox.textContent = `"${getRandomQuote()}"`;
    }
    state.endTime = Date.now() + state.timeLeft * 1000;
    state.isRunning = true;
    if (!state.timerId) state.timerId = setInterval(timerLoop, 250);
  } else {
    state.isRunning = false;
    state.endTime = null;
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }
  updateUI();
}
