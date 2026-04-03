import { DAYS_OF_WEEK } from './config.js';
import state from './state.js';
import { saveSettings } from './storage.js';
import { updateUI, getTargetInfo } from './ui.js';

export function renderSettings() {
  const focusInput = document.getElementById('set-focus-time');
  const breakInput = document.getElementById('set-break-time');
  const daysContainer = document.getElementById('days-container');

  if (focusInput) focusInput.value = state.settings.focusInterval;
  if (breakInput) breakInput.value = state.settings.breakInterval;

  if (!daysContainer) return;
  daysContainer.innerHTML = '';

  DAYS_OF_WEEK.forEach((dayName, index) => {
    const isChecked = state.settings.workDays.includes(index);
    const timeVal = state.settings.offTimes[index] || '17:30';

    const row = document.createElement('div');
    row.className = 'setting-row';
    row.innerHTML = `
      <label class="day-label">
        <input type="checkbox" data-day="${index}" ${isChecked ? 'checked' : ''}>
        ${dayName}
      </label>
      <input type="time" data-time-day="${index}" value="${timeVal}">
    `;
    daysContainer.appendChild(row);
  });
}

export function handleSaveSettings() {
  const focusInput = document.getElementById('set-focus-time');
  const breakInput = document.getElementById('set-break-time');
  const daysContainer = document.getElementById('days-container');
  const targetMsgEl = document.getElementById('target-msg');

  state.settings.focusInterval = parseInt(focusInput?.value) || 20;
  state.settings.breakInterval = parseInt(breakInput?.value) || 5;

  const newWorkDays = [];
  const newOffTimes = {};

  daysContainer?.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    const dayIdx = parseInt(cb.getAttribute('data-day'));
    if (cb.checked) newWorkDays.push(dayIdx);
  });

  daysContainer?.querySelectorAll('input[type="time"]').forEach((ti) => {
    const dayIdx = parseInt(ti.getAttribute('data-time-day'));
    newOffTimes[dayIdx] = ti.value;
  });

  state.settings.workDays = newWorkDays;
  state.settings.offTimes = newOffTimes;
  saveSettings();

  if (!state.isRunning) {
    state.timeLeft =
      (state.currentMode === 'FOCUS'
        ? state.settings.focusInterval
        : state.settings.breakInterval) * 60;
    updateUI();
  }

  if (targetMsgEl) targetMsgEl.textContent = getTargetInfo();
  closeSettings();
}

export function openSettings() {
  renderSettings();
  document.getElementById('settings-modal')?.classList.add('active');
}

export function closeSettings() {
  document.getElementById('settings-modal')?.classList.remove('active');
}
