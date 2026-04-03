export function triggerNotification(message, title = 'FlowBreak Alert') {
  if (!('Notification' in window)) return;
  if (Notification.permission === 'granted') {
    const n = new Notification(title, {
      body: message,
      icon: 'https://cdn-icons-png.flaticon.com/512/4305/4305432.png',
      requireInteraction: true,
    });
    n.onclick = function () {
      window.focus();
      this.close();
    };
  }
}

export async function requestPermission() {
  if (!('Notification' in window)) return false;
  const result = await Notification.requestPermission();
  updatePermissionStatus(result);
  return result === 'granted';
}

export function updatePermissionStatus(permission) {
  const container = document.getElementById('perm-status');
  if (!container) return;

  const iconSuccess = `<svg style="color:var(--success)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
  const iconDanger = `<svg style="color:var(--danger)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;

  if (permission === 'granted') {
    container.innerHTML = `${iconSuccess} <span>Notifications Active</span>`;
  } else {
    container.innerHTML = `${iconDanger} <span>Notifications Blocked</span>`;
  }
}
