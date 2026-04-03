import { CIRCLE_CIRCUMFERENCE, QUOTES } from './config.js';
import state from './state.js';
import { iconFocus, iconBreak } from './icons.js';
import { triggerConfetti } from './confetti.js';

export function isWorkDayOver() {
  const now = new Date();
  const day = now.getDay();
  if (!state.settings.workDays.includes(day)) return true;

  const timeStr = state.settings.offTimes[day] || '17:30';
  const [hours, mins] = timeStr.split(':').map(Number);
  const target = new Date(now);
  target.setHours(hours, mins, 0, 0);

  return now >= target;
}

export function getLevel(pts) {
  if (pts < 10) return 'Novice';
  if (pts < 30) return 'Apprentice';
  if (pts < 60) return 'Adept';
  if (pts < 100) return 'Expert';
  return 'Master';
}

export function updateStatsUI() {
  const statPoints = document.getElementById('stat-points');
  const statLevel = document.getElementById('stat-level');
  const statDaily = document.getElementById('stat-daily');
  if (statPoints) statPoints.textContent = state.stats.points;
  if (statLevel) statLevel.textContent = getLevel(state.stats.points);
  if (statDaily) statDaily.textContent = state.stats.dailyCount;
}

export function getTargetInfo() {
  const now = new Date();
  const day = now.getDay();

  if (!state.settings.workDays.includes(day)) {
    return "It's your defined day off! Relax and enjoy.";
  }

  const timeStr = state.settings.offTimes[day] || '17:30';
  const [hours, mins] = timeStr.split(':').map(Number);
  const target = new Date(now);
  target.setHours(hours, mins, 0, 0);

  const diffMs = target - now;

  if (diffMs <= 0) {
    if (!state.hasCelebratedToday && state.stats.dailyCount > 0) {
      triggerConfetti();
      state.hasCelebratedToday = true;
    }
    return `Your work day target (${timeStr}) has passed. Time to wrap up!`;
  }

  const hrs = Math.floor(diffMs / (1000 * 60 * 60));
  const mns = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  return `${hrs}h ${mns}m until your day ends at ${timeStr}.`;
}

export function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const s = (totalSeconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export function getRandomQuote() {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}

function updatePageTitle() {
  if (state.isRunning) {
    const modeLabel = state.currentMode === 'FOCUS' ? 'Focus' : 'Break';
    document.title = `${formatTime(state.timeLeft)} - ${modeLabel} | FlowBreak`;
  } else {
    document.title = 'FlowBreak - Interval Tracker';
  }
}

export function updateUI() {
  const timeDisplay = document.getElementById('time-display');
  const progressCircle = document.getElementById('progress-circle');
  const mainContent = document.getElementById('main-content');
  const modeIcon = document.getElementById('mode-icon');
  const modeText = document.getElementById('mode-text');
  const startBtnText = document.getElementById('start-btn-text');
  const btnStart = document.getElementById('btn-start');
  const btnStop = document.getElementById('btn-stop');
  const missionInput = document.getElementById('mission-input');

  if (timeDisplay) timeDisplay.textContent = formatTime(state.timeLeft);

  const totalSeconds =
    (state.currentMode === 'FOCUS'
      ? state.settings.focusInterval
      : state.settings.breakInterval) * 60;
  const progressPercentage = ((totalSeconds - state.timeLeft) / totalSeconds) * 100;
  const offset = CIRCLE_CIRCUMFERENCE - (CIRCLE_CIRCUMFERENCE * progressPercentage) / 100;

  if (progressCircle) {
    progressCircle.style.strokeDashoffset = offset;
    const ring = progressCircle.closest('.progress-ring');
    if (ring) ring.setAttribute('aria-valuenow', Math.round(progressPercentage));
  }

  if (state.currentMode === 'BREAK') {
    mainContent?.classList.add('mode-break');
    if (modeText) modeText.textContent = 'BREAK TIME';
    if (modeIcon) modeIcon.innerHTML = iconBreak;
    if (startBtnText) startBtnText.textContent = 'Start Break';
  } else {
    mainContent?.classList.remove('mode-break');
    if (modeText) modeText.textContent = 'FOCUS TIME';
    if (modeIcon) modeIcon.innerHTML = iconFocus;
    if (startBtnText) startBtnText.textContent = 'Start Focus';
  }

  if (state.isRunning) {
    btnStart?.classList.add('hidden');
    btnStop?.classList.remove('hidden');
    if (missionInput) missionInput.disabled = true;
  } else {
    btnStart?.classList.remove('hidden');
    btnStop?.classList.add('hidden');
    if (missionInput) missionInput.disabled = false;
  }

  updatePageTitle();
}
