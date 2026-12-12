import { Coordinates, CalculationMethod, PrayerTimes, Madhab } from 'adhan';

export const METHODS = {
  MoonsightingCommittee: 'Moonsighting Committee (common in the UK)',
  MuslimWorldLeague: 'Muslim World League',
  Karachi: 'University of Islamic Sciences, Karachi',
  NorthAmerica: 'ISNA (North America)',
  Egyptian: 'Egyptian General Authority',
  UmmAlQura: 'Umm al-Qura, Makkah',
  Dubai: 'Dubai',
  Qatar: 'Qatar',
  Kuwait: 'Kuwait',
  Singapore: 'Singapore',
  Turkey: 'Turkey (Diyanet)',
  Tehran: 'Tehran',
};

const KEY = 'mid-prayer-settings';
const DEFAULTS = { method: 'MoonsightingCommittee', madhab: 'Shafi', notify: false };

export function loadSettings() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return { ...DEFAULTS }; }
}
export function saveSettings(s) { localStorage.setItem(KEY, JSON.stringify(s)); }

export const PRAYER_ROWS = [
  ['fajr', 'Fajr'], ['sunrise', 'Sunrise'], ['dhuhr', 'Dhuhr'], ['asr', 'Asr'], ['maghrib', 'Maghrib'], ['isha', 'Isha'],
];
export const NOTIFY_KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

export function timesFor(settings, date = new Date()) {
  if (settings.lat == null || settings.lng == null) return null;
  const params = (CalculationMethod[settings.method] || CalculationMethod.MoonsightingCommittee)();
  params.madhab = settings.madhab === 'Hanafi' ? Madhab.Hanafi : Madhab.Shafi;
  return new PrayerTimes(new Coordinates(settings.lat, settings.lng), date, params);
}

// The next of the five prayers after `now` (looks into tomorrow after Isha).
export function nextPrayer(settings, now = new Date()) {
  const today = timesFor(settings, now);
  if (!today) return null;
  for (const k of NOTIFY_KEYS) if (today[k] > now) return { key: k, time: today[k] };
  const tomorrow = new Date(now); tomorrow.setDate(tomorrow.getDate() + 1);
  return { key: 'fajr', time: timesFor(settings, tomorrow).fajr };
}

export const fmt = (d) => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
