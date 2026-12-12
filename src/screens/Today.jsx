import { useEffect, useRef, useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase.js';
import { PRAYERS, loadDay, saveDay, emptyDay } from '../data.js';
import { dayKey, gregorianLabel, hijriLabel } from '../dates.js';
import { CheckIcon, ResetIcon } from '../icons.jsx';
import DailyVerse from '../DailyVerse.jsx';
import PrayerTimesCard from './PrayerTimesCard.jsx';

const DHIKR = [
  { id: 'subhanallah', label: 'SubhanAllah', goal: 33 },
  { id: 'alhamdulillah', label: 'Alhamdulillah', goal: 33 },
  { id: 'allahuakbar', label: 'Allahu Akbar', goal: 34 },
  { id: 'astaghfirullah', label: 'Astaghfirullah', goal: 100 },
];
const NEXT = { undefined: 'ontime', ontime: 'qadha', qadha: null, null: 'ontime' };
const STATUS = { ontime: 'On time', qadha: 'Qadha' };

export default function Today({ user }) {
  const [key] = useState(() => dayKey());
  const [day, setDay] = useState(null);
  const [dhikrId, setDhikrId] = useState(DHIKR[0].id);
  const [saveState, setSaveState] = useState('');
  const timers = useRef({});

  useEffect(() => {
    loadDay(user.uid, key).then(setDay).catch(() => setDay(emptyDay()));
  }, [user.uid, key]);

  function persist(patch, delay = 0) {
    const field = Object.keys(patch)[0];
    clearTimeout(timers.current[field]);
    setSaveState('Saving…');
    timers.current[field] = setTimeout(() => {
      saveDay(user.uid, key, patch).then(() => setSaveState('Saved')).catch(() => setSaveState('Could not save. Check your connection.'));
    }, delay);
  }

  function update(patch, delay) {
    setDay((d) => ({ ...d, ...patch }));
    persist(patch, delay);
  }

  if (!day) return <main className="content"><p className="muted" role="status">Loading today…</p></main>;

  const done = PRAYERS.filter((p) => day.prayers[p]).length;
  const onTime = PRAYERS.filter((p) => day.prayers[p] === 'ontime').length;
  const dhikr = DHIKR.find((d) => d.id === dhikrId);
  const counts = typeof day.dhikr === 'object' && day.dhikr ? day.dhikr : {};
  const count = counts[dhikrId] || 0;
  const first = (user.displayName || '').split(' ')[0];
  const hijri = hijriLabel();

  return (
    <main className="content">
      <div className="topbar">
        <div>
          <p className="muted">{gregorianLabel()}{hijri && ` · ${hijri}`}</p>
          <h1 className="h1">Assalamu alaikum{first && `, ${first}`}</h1>
        </div>
        <button type="button" className="link-btn" onClick={() => signOut(auth)}>Log out</button>
      </div>

      <DailyVerse />

      <PrayerTimesCard />

      <section className="card" aria-labelledby="prayers-h">
        <div className="row">
          <h2 id="prayers-h" className="h2">Prayers</h2>
          <span className="muted">{done} of 5 prayed · {onTime} on time</span>
        </div>
        <div className="prayers">
          {PRAYERS.map((p) => {
            const st = day.prayers[p] || null;
            return (
              <button key={p} type="button" className={`prayer ${st || ''}`}
                aria-label={`${p}: ${STATUS[st] || 'not yet'}`}
                onClick={() => update({ prayers: { ...day.prayers, [p]: NEXT[st] } })}>
                <span className="dot">
                  {st === 'ontime' && <CheckIcon />}
                  {st === 'qadha' && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M12 6v6l4 2" /></svg>}
                </span>
                {p}
                <span className="st">{STATUS[st] || 'Not yet'}</span>
              </button>
            );
          })}
        </div>
        <p className="muted small">Tap once for on time, twice for qadha, three times to clear.</p>
      </section>

      <section className="card dark dhikr" aria-labelledby="dhikr-h">
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <h2 id="dhikr-h" className="h2">Dhikr</h2>
          <label className="muted">
            <span className="sr-only" style={{ position: 'absolute', left: -9999 }}>Which dhikr</span>
            <select className="select" value={dhikrId} onChange={(e) => setDhikrId(e.target.value)}>
              {DHIKR.map((d) => <option key={d.id} value={d.id}>{d.label} · goal {d.goal}</option>)}
            </select>
          </label>
          <p className="count" aria-live="polite">{count}<span style={{ fontSize: 16, color: 'var(--on-green-muted)' }}> / {dhikr.goal}</span></p>
        </div>
        <button type="button" className="round" aria-label="Reset count"
          onClick={() => update({ dhikr: { ...counts, [dhikrId]: 0 } })}><ResetIcon /></button>
        <button type="button" className="tap"
          onClick={() => update({ dhikr: { ...counts, [dhikrId]: count + 1 } }, 600)}>Tap</button>
      </section>

      <div className="two">
        <section className="card" aria-labelledby="quran-h">
          <h2 id="quran-h" className="h2" style={{ fontSize: 16 }}>Qur'an today</h2>
          <div className="stepper">
            <button type="button" aria-label="One page fewer" onClick={() => update({ pages: Math.max(0, day.pages - 1) }, 400)}>−</button>
            <span className="big">{day.pages}</span>
            <button type="button" aria-label="One page more" onClick={() => update({ pages: day.pages + 1 }, 400)}>+</button>
          </div>
          <p className="muted small center">pages read</p>
        </section>
        <section className="card" aria-labelledby="fast-h">
          <h2 id="fast-h" className="h2" style={{ fontSize: 16 }}>Fasting</h2>
          <button type="button" className="toggle" aria-pressed={day.fasting}
            onClick={() => update({ fasting: !day.fasting })}>{day.fasting ? 'Fasting today' : 'Not fasting'}</button>
          <p className="muted small center">Sunnah, Ramadan or make-up</p>
        </section>
      </div>

      <section className="card" aria-labelledby="charity-h">
        <div className="row">
          <h2 id="charity-h" className="h2">Charity</h2>
          <button type="button" className="toggle" style={{ padding: '0 16px' }} aria-pressed={!!day.charity}
            onClick={() => update({ charity: !day.charity })}>{day.charity ? 'Gave sadaqah today' : 'Not yet today'}</button>
        </div>
        <label htmlFor="charity-note" style={{ position: 'absolute', left: -9999 }}>Charity note</label>
        <input id="charity-note" type="text" placeholder="What or who did you give to? (optional)" value={day.charityNote || ''}
          onChange={(e) => update({ charityNote: e.target.value }, 800)} />
        <p className="muted small">A smile, a meal or a donation: every good deed counts.</p>
      </section>

      <section className="card">
        <label htmlFor="grat" className="h2">Alhamdulillah for…</label>
        <textarea id="grat" rows="2" placeholder="Three things I'm grateful for today" value={day.gratitude}
          onChange={(e) => update({ gratitude: e.target.value }, 800)} />
        <label htmlFor="journal" className="h2">Reflection</label>
        <textarea id="journal" rows="4" placeholder="How was my day with Allah? What can I do better tomorrow?" value={day.reflection}
          onChange={(e) => update({ reflection: e.target.value }, 800)} />
        <p className="saving" role="status">{saveState}</p>
      </section>
    </main>
  );
}
