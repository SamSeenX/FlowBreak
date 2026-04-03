import state from './state.js';

export async function fetchWeather() {
  if (!navigator.geolocation) return;

  navigator.geolocation.getCurrentPosition(async (position) => {
    const { latitude, longitude } = position.coords;
    try {
      const resp = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code&hourly=temperature_2m,apparent_temperature,weather_code&timezone=auto`
      );
      const data = await resp.json();
      
      const now = new Date();
      const current = data.current;

      // Extract shift-end prediction
      const day = now.getDay();
      const timeStr = state.settings.offTimes[day] || '17:30';
      const [hours] = timeStr.split(':').map(Number);
      
      const targetHourIndex = hours; 
      const predictionTemp = data.hourly.temperature_2m[targetHourIndex];
      const predictionApparent = data.hourly.apparent_temperature[targetHourIndex];
      const predictionCode = data.hourly.weather_code[targetHourIndex];

      state.weather = {
        current: { 
          temp: Math.round(current.temperature_2m), 
          feels: Math.round(current.apparent_temperature),
          humidity: current.relative_humidity_2m,
          code: current.weather_code 
        },
        shiftEnd: { 
          time: timeStr, 
          temp: Math.round(predictionTemp), 
          feels: Math.round(predictionApparent),
          code: predictionCode 
        }
      };

      renderWeather();
    } catch (err) {
      console.error('Weather fetch failed:', err);
    }
  });
}

const WEATHER_ICONS = {
  0: '☀️', // Clear sky
  1: '🌤️', // Mainly clear
  2: '⛅', // Partly cloudy
  3: '☁️', // Overcast
  45: '🌫️', // Fog
  48: '🌫️',
  51: '🌧️', // Drizzle
  61: '🌧️', // Rain
  71: '❄️', // Snow
  95: '⛈️', // Thunderstorm
};

function getWeatherDescription(code) {
  if (code === 0) return 'Clear';
  if (code <= 3) return 'Cloudy';
  if (code <= 48) return 'Foggy';
  if (code <= 67) return 'Rainy';
  if (code <= 77) return 'Snowy';
  return 'Stormy';
}

function getWeatherIcon(code) {
  const icon = WEATHER_ICONS[code];
  if (icon) return icon;
  if (code < 10) return '☀️';
  if (code < 50) return '☁️';
  if (code < 70) return '🌧️';
  return '⛈️';
}

export function renderWeather() {
  const container = document.getElementById('weather-widget');
  if (!container || !state.weather) return;

  const { current, shiftEnd } = state.weather;

  container.innerHTML = `
    <div class="weather-section current" title="${getWeatherDescription(current.code)}">
      <div class="weather-main">
        <span class="weather-icon big">${getWeatherIcon(current.code)}</span>
        <div class="weather-details">
          <span class="weather-label">Currently</span>
          <span class="weather-temp-main">${current.temp}°</span>
        </div>
      </div>
      <div class="weather-sub">
        <span>Feels ${current.feels}°</span>
        <span class="dot">·</span>
        <span>${current.humidity}% <small>RH</small></span>
      </div>
    </div>

    <div class="weather-divider"></div>

    <div class="weather-section end" title="Predicted weather for shift end at ${shiftEnd.time}">
      <div class="weather-main">
        <span class="weather-icon big">${getWeatherIcon(shiftEnd.code)}</span>
        <div class="weather-details">
          <span class="weather-label">Shift End</span>
          <span class="weather-temp-main">${shiftEnd.temp}° <small>(Feels ${shiftEnd.feels}°)</small></span>
        </div>
      </div>
      <div class="weather-sub">
        <span>Target: ${shiftEnd.time} Today</span>
      </div>
    </div>
  `;
}
