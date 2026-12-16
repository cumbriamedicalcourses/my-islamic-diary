import { useEffect, useRef, useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase.js';
import { PRAYERS, loadDay, saveDay, emptyDay } from '../data.js';
import { dayKey, addDays, gregorianLabel, hijriLabel } from '../dates.js';
import { CheckIcon, ResetIcon } from '../icons.jsx';
import DailyVerse from '../DailyVerse.jsx';
import PrayerTimesCard from './PrayerTimesCard.jsx';

const ADHKAR = [
  { id: 'morning', label: 'Morning adhkar' },
  { id: 'evening', label: 'Evening adhkar' },
  { id: 'other', label: 'Other dhikr' },
];
const TARGETS = [33, 100, 0];
const TARGET_KEY = 'mid-tasbeeh-target';
const NEXT = { undefined: 'ontime', ontime: 'qadha', qadha: null, null: 'ontime' };
const STATUS = { ontime: 'On time', qadha: 'Qadha' };

export default function Today({ user, date, onDate }) {
  const key = dayKey(date);
  const isToday = key === dayKey();
  const [day, setDay] = useState(null);
  const [target, setTarget] = useState(() => {
    const saved = localStorage.getItem(TARGET_KEY);
    return saved !== null && TARGETS.includes(Number(saved)) ? Number(saved) : 33;
  });
  const [saveState, setSaveState] = useState('');
  const timers = useRef({});

  useEffect(() => {
    loadDay(user.uid, key).then(setDay).catch(() => setDay(emptyDay()));
  }, [user.uid, key]);

  function persist(patch, delay = 0) {
    const field = `${key}:${Object.keys(patch)[0]}`;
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
  const count = day.tasbeeh || 0;
  const adhkar = day.adhkar || {};
  const night = day.night || {};
  const rakahs = night.rakahs || 0;

  function chooseTarget(t) {
    setTarget(t);
    localStorage.setItem(TARGET_KEY, String(t));
  }

  function tapTasbeeh() {
    const next = count + 1;
    if (target && next % target === 0 && navigator.vibrate) navigator.vibrate(80);
    update({ tasbeeh: next }, 600);
  }
  const first = (user.displayName || '').split(' ')[0];
  const hijri = hijriLabel(date);

  return (
    <main className="content">
      <div className="topbar">
        <div>
          <p className="muted">{isToday ? `${gregorianLabel(date)}${hijri ? ` · ${hijri}` : ''}` : hijri}</p>
          <h1 className="h1">{isToday ? `Assalamu alaikum${first ? `, ${first}` : ''}` : gregorianLabel(date)}</h1>
        </div>
        <button type="button" className="link-btn" onClick={() => signOut(auth)}>Log out</button>
      </div>

      <nav className="daynav" aria-label="Choose day">
        <button type="button" onClick={() => onDate(addDays(date, -1))}>‹ Previous</button>
        {isToday
          ? <span className="muted small">Today</span>
          : <button type="button" className="daynav-today" onClick={() => onDate(null)}>Back to today</button>}
        <button type="button" disabled={isToday} onClick={() => onDate(addDays(date, 1))}>Next ›</button>
      </nav>

      {isToday ? (
        <DailyVerse />
      ) : (
        <p className="past-note" role="status">You're editing a past day. Changes save to {gregorianLabel(date)}, so you can mark a prayer you made up later as qadha.</p>
      )}

      {isToday && <PrayerTimesCard />}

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

      <section className="card" aria-labelledby="night-h">
        <div className="row">
          <h2 id="night-h" className="h2">Night prayer</h2>
          <span className="muted small">Tahajjud · Qiyam al-layl</span>
        </div>
        <div className="two" style={{ gap: 10 }}>
          <button type="button" className="toggle" aria-pressed={!!night.prayed}
            onClick={() => update({ night: { ...night, prayed: !night.prayed } })}>{night.prayed ? 'Prayed night prayer' : 'Night prayer not yet'}</button>
          <button type="button" className="toggle" aria-pressed={!!night.witr}
            onClick={() => update({ night: { ...night, witr: !night.witr } })}>{night.witr ? 'Prayed Witr' : 'Witr not yet'}</button>
        </div>
        {night.prayed && (
          <div className="row">
            <span id="rakah-l" className="muted">Rak'ahs (without Witr)</span>
            <div className="stepper small-stepper" role="group" aria-labelledby="rakah-l">
              <button type="button" aria-label="Two rak'ahs fewer" onClick={() => update({ night: { ...night, rakahs: Math.max(0, rakahs - 2) } }, 400)}>−</button>
              <span className="big" aria-live="polite">{rakahs}</span>
              <button type="button" aria-label="Two rak'ahs more" onClick={() => update({ night: { ...night, rakahs: rakahs + 2 } }, 400)}>+</button>
            </div>
          </div>
        )}
        <p className="muted small">Record the night prayer on the day it belongs to, for example tonight's Tahajjud on today's page.</p>
      </section>

      <section className="card dark" aria-labelledby="dhikr-h">
        <div className="dhikr">
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <h2 id="dhikr-h" className="h2">Tasbeeh</h2>
            <p className="count" aria-live="polite">{count}{target > 0 && <span style={{ fontSize: 16, color: 'var(--on-green-muted)' }}> / {target}</span>}</p>
          </div>
          <button type="button" className="round" aria-label="Reset count"
            onClick={() => update({ tasbeeh: 0 })}><ResetIcon /></button>
          <button type="button" className="tap" onClick={tapTasbeeh}>Tap</button>
        </div>
        <div className="targets" role="group" aria-labelledby="target-l">
          <span id="target-l" className="muted small">Target</span>
          {TARGETS.map((t) => (
            <button key={t} type="button" aria-pressed={target === t} onClick={() => chooseTarget(t)}>{t || 'None'}</button>
          ))}
        </div>
        <div className="adhkar">
          <h3 className="label-dark">Today's dhikr</h3>
          {ADHKAR.map((d) => (
            <label key={d.id} className="tick">
              <input type="checkbox" checked={!!adhkar[d.id]}
                onChange={() => update({ adhkar: { ...adhkar, [d.id]: !adhkar[d.id] } })} />
              <span className="box" aria-hidden="true"><CheckIcon /></span>
              {d.label}
            </label>
          ))}
          {adhkar.other && (
            <>
              <label htmlFor="dhikr-note" style={{ position: 'absolute', left: -9999 }}>What did you recite?</label>
              <input id="dhikr-note" type="text" className="dark-input" placeholder="What did you recite?"
                value={day.adhkarNote || ''} onChange={(e) => update({ adhkarNote: e.target.value }, 800)} />
            </>
          )}
        </div>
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
