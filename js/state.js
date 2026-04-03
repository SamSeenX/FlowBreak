import { DEFAULT_SETTINGS } from './config.js';

const state = {
  settings: { ...DEFAULT_SETTINGS },
  stats: { points: 0, lastDate: null, dailyCount: 0 },
  isRunning: false,
  currentMode: 'FOCUS',
  endTime: null,
  timeLeft: 0,
  timerId: null,
  msgIntervalId: null,
  hasCelebratedToday: false,
  weather: null,
};

export default state;
