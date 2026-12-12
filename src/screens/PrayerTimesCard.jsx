import { useEffect, useState } from 'react';
import { loadSettings, saveSettings, timesFor, nextPrayer, PRAYER_ROWS, METHODS, fmt } from '../prayerTimes.js';
import { enableNotifications, notificationsSupported, scheduleNext } from '../notify.js';

function until(t) {
  const mins = Math.max(0, Math.round((t - Date.now()) / 60000));
  const h = Math.floor(mins / 60), m = mins % 60;
  return h ? `${h} h ${m} min` : `${m} min`;
}

export default function PrayerTimesCard() {
  const [s, setS] = useState(loadSettings);
  const [now, setNow] = useState(new Date());
  const [msg, setMsg] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => { const id = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(id); }, []);
  useEffect(() => { saveSettings(s); scheduleNext(); }, [s]);

  function locate() {
    setMsg('');
    if (!navigator.geolocation) { setMsg('Your browser cannot share your location.'); return; }
    setMsg('Finding your location…');
    navigator.geolocation.getCurrentPosition(
      (p) => { setS((x) => ({ ...x, lat: +p.coords.latitude.toFixed(4), lng: +p.coords.longitude.toFixed(4) })); setMsg(''); },
      () => setMsg('Location was not shared. Please allow location access for this site and try again.'),
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 86400000 },
    );
  }

  async function toggleNotify() {
    if (s.notify) { setS({ ...s, notify: false }); return; }
    const r = await enableNotifications();
    if (r === 'granted') { setS({ ...s, notify: true }); setMsg(''); }
    else if (r === 'unsupported') setMsg("This browser doesn't support notifications. On iPhone, add the app to your Home Screen first.");
    else setMsg('Notifications are blocked. Allow them for myislamicdiary.com in your browser settings, then try again.');
  }

  if (s.lat == null) {
    return (
      <section className="card" aria-labelledby="pt-h">
        <h2 id="pt-h" className="h2">Prayer times</h2>
        <p className="muted">Share your location once to see today's prayer times. It stays on this device.</p>
        <button type="button" className="toggle" onClick={locate}>Use my location</button>
        {msg && <p className="muted small" role="status">{msg}</p>}
      </section>
    );
  }

  const t = timesFor(s, now);
  const next = nextPrayer(s, now);
  return (
    <section className="card" aria-labelledby="pt-h">
      <div className="row">
        <h2 id="pt-h" className="h2">Prayer times</h2>
        <span className="muted">Next: <b style={{ color: 'var(--green)' }}>{PRAYER_ROWS.find(([k]) => k === next.key)[1]}</b> in {until(next.time)}</span>
      </div>
      <div className="pt-grid">
        {PRAYER_ROWS.map(([k, label]) => (
          <div key={k} className={`pt ${k === next.key && t[k].getDate() === next.time.getDate() ? 'next' : ''} ${k === 'sunrise' ? 'sun' : ''}`}>
            <span>{label}</span><b>{fmt(t[k])}</b>
          </div>
        ))}
      </div>
      {notificationsSupported() && (
        <button type="button" className="toggle" aria-pressed={!!s.notify} onClick={toggleNotify}>
          {s.notify ? 'Silent reminders on' : 'Turn on silent reminders'}
        </button>
      )}
      <button type="button" className="link-btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide settings' : 'Settings'}</button>
      {open && (
        <div className="pt-settings">
          <label className="field">Calculation method
            <select className="sel" value={s.method} onChange={(e) => setS({ ...s, method: e.target.value })}>
              {Object.entries(METHODS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
          <label className="field">Asr time
            <select className="sel" value={s.madhab} onChange={(e) => setS({ ...s, madhab: e.target.value })}>
              <option value="Shafi">Standard (Shafi'i, Maliki, Hanbali)</option>
              <option value="Hanafi">Hanafi</option>
            </select>
          </label>
          <button type="button" className="link-btn" onClick={locate}>Update my location</button>
          <p className="muted small">Times are calculated on your device. Check them against your local mosque's timetable and adjust the settings if needed.</p>
        </div>
      )}
      {msg && <p className="muted small" role="status">{msg}</p>}
    </section>
  );
}
