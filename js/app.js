import state from './state.js';
import { loadStorage } from './storage.js';
import { updateStatsUI, updateUI, getTargetInfo } from './ui.js';
import { updatePermissionStatus, requestPermission } from './notifications.js';
import { toggleTimer } from './timer.js';
import { openSettings, closeSettings, handleSaveSettings } from './settings.js';
import { fetchWeather } from './weather.js';

function bindEvents() {
  document.getElementById('btn-start')?.addEventListener('click', () => {
    requestPermission();
    toggleTimer();
  });
  document.getElementById('btn-stop')?.addEventListener('click', toggleTimer);

  document.getElementById('btn-zen')?.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen();
    }
  });

  document.getElementById('btn-skip')?.addEventListener('click', () => {
    if (state.isRunning) {
      state.endTime = Date.now() + 1000;
    }
  });

  document.getElementById('btn-settings')?.addEventListener('click', openSettings);
  document.getElementById('close-settings')?.addEventListener('click', closeSettings);
  document.getElementById('btn-save-settings')?.addEventListener('click', handleSaveSettings);

  document.getElementById('settings-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'settings-modal') closeSettings();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('settings-modal');
      if (modal?.classList.contains('active')) {
        closeSettings();
        return;
      }
    }

    if (e.target.tagName === 'INPUT') return;

    if (e.code === 'Space') {
      e.preventDefault();
      toggleTimer();
    }
  });
}

function init() {
  loadStorage();
  updateStatsUI();
  state.timeLeft = state.settings.focusInterval * 60;

  if ('Notification' in window) {
    updatePermissionStatus(Notification.permission);
  }

  const targetMsgEl = document.getElementById('target-msg');
  if (targetMsgEl) targetMsgEl.textContent = getTargetInfo();

  state.msgIntervalId = setInterval(() => {
    if (targetMsgEl) targetMsgEl.textContent = getTargetInfo();
  }, 60000);

  // Weather init
  fetchWeather();
  setInterval(fetchWeather, 30 * 60 * 1000); // Update weather every 30 mins

  updateUI();
  bindEvents();
}

init();
