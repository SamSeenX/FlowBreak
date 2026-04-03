import { STORAGE_KEY_SETTINGS, STORAGE_KEY_STATS, DEFAULT_SETTINGS } from './config.js';
import state from './state.js';

export function loadStorage() {
  const storedSettings = localStorage.getItem(STORAGE_KEY_SETTINGS);
  if (storedSettings) {
    state.settings = { ...DEFAULT_SETTINGS, ...JSON.parse(storedSettings) };
  }

  const storedStats = localStorage.getItem(STORAGE_KEY_STATS);
  if (storedStats) {
    state.stats = JSON.parse(storedStats);
  }

  const today = new Date().toDateString();
  if (state.stats.lastDate !== today) {
    state.stats.dailyCount = 0;
    state.stats.lastDate = today;
    state.hasCelebratedToday = false;
    saveStats();
  }
}

export function saveSettings() {
  localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(state.settings));
}

export function saveStats() {
  localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(state.stats));
}
