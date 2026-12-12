import { nextPrayer, loadSettings, PRAYER_ROWS } from './prayerTimes.js';

let timer = null;
const NAMES = Object.fromEntries(PRAYER_ROWS);

export const notificationsSupported = () => 'Notification' in window && 'serviceWorker' in navigator;

export async function enableNotifications() {
  if (!notificationsSupported()) return 'unsupported';
  const result = await Notification.requestPermission();
  return result; // 'granted' | 'denied' | 'default'
}

async function show(key) {
  const reg = await navigator.serviceWorker.ready;
  reg.showNotification(`It's time for ${NAMES[key]}`, {
    body: 'May Allah accept your prayer.',
    icon: '/icon.svg',
    badge: '/icon.svg',
    tag: `prayer-${key}`,
    silent: true, // no sound or vibration
  });
}

// Schedules a quiet notification for the next prayer while the app is open
// (in a tab, or installed on the home screen and running in the background).
export function scheduleNext() {
  clearTimeout(timer);
  const s = loadSettings();
  if (!s.notify || !notificationsSupported() || Notification.permission !== 'granted') return;
  const next = nextPrayer(s);
  if (!next) return;
  const wait = Math.min(next.time - Date.now(), 2 ** 31 - 1);
  timer = setTimeout(async () => {
    try { await show(next.key); } catch { /* ignore */ }
    setTimeout(scheduleNext, 60_000);
  }, Math.max(wait, 0));
}
