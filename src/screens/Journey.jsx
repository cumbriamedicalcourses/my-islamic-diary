import { useEffect, useState } from 'react';
import { PRAYERS, loadDays, prayedCount, emptyDay } from '../data.js';
import { dayKey, addDays } from '../dates.js';

export default function Journey({ user }) {
  const [days, setDays] = useState(null);
  const [sel, setSel] = useState(6);
  const today = new Date();

  useEffect(() => {
    // Look back far enough for the streak and this month's fasts.
    const from = addDays(today, -60);
    loadDays(user.uid, dayKey(from), dayKey(today)).then(setDays).catch(() => setDays({}));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.uid]);

  if (!days) return <main className="content"><p className="muted" role="status">Loading…</p></main>;

  const get = (d) => days[dayKey(d)] || emptyDay();
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));

  // Streak: consecutive days with all five prayers, counting back from today
  // (today only counts once it is complete, so an unfinished today doesn't break it).
  let streak = 0;
  for (let i = prayedCount(get(today)) === 5 ? 0 : 1; i <= 60; i++) {
    if (prayedCount(get(addDays(today, -i))) === 5) streak++; else break;
  }
  const pagesWeek = week.reduce((s, d) => s + (get(d).pages || 0), 0);
  const monthPrefix = dayKey(today).slice(0, 7);
  const fastsMonth = Object.entries(days).filter(([k, v]) => k.startsWith(monthPrefix) && v.fasting).length;

  const selDate = week[sel];
  const s = get(selDate);
  const onTime = PRAYERS.filter((p) => s.prayers[p] === 'ontime').length;
  const qadha = PRAYERS.filter((p) => s.prayers[p] === 'qadha').length;

  return (
    <main className="content">
      <h1 className="h1">My journey</h1>
      <div className="stats">
        <div className="stat"><b>{streak}</b><span className="muted small">day prayer streak</span></div>
        <div className="stat"><b>{pagesWeek}</b><span className="muted small">pages in 7 days</span></div>
        <div className="stat"><b>{fastsMonth}</b><span className="muted small">fasts this month</span></div>
      </div>

      <section className="card">
        <h2 className="h2">Last 7 days</h2>
        <div className="week">
          {week.map((d, i) => {
            const day = get(d);
            return (
              <button key={i} type="button" className="day" aria-pressed={i === sel}
                aria-label={`${d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}: ${prayedCount(day)} of 5 prayers`}
                onClick={() => setSel(i)}>
                {d.toLocaleDateString('en-GB', { weekday: 'short' })}
                <span className="dots" aria-hidden="true">
                  {PRAYERS.map((p) => <span key={p} className={day.prayers[p] || ''} />)}
                </span>
              </button>
            );
          })}
        </div>
        <p className="muted small">Each dot is one prayer: green on time, gold qadha. Tap a day to see its entry.</p>
      </section>

      <section className="card" style={{ gap: 8 }}>
        <h2 className="h2">{selDate.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
        <p className="muted">{[
          `${onTime} on time`, `${qadha} qadha`, `${s.pages || 0} pages of Qur'an`,
          s.night?.prayed && `night prayer${s.night.rakahs ? ` (${s.night.rakahs} rak'ahs)` : ''}`,
          s.night?.witr && 'Witr', s.fasting && 'fasted', s.charity && 'gave charity',
        ].filter(Boolean).join(' · ')}</p>
        {(s.adhkar?.morning || s.adhkar?.evening || s.adhkar?.other || s.tasbeeh > 0) && (
          <>
            <p className="label">Dhikr</p>
            <p className="entry">{[
              s.adhkar?.morning && 'Morning adhkar', s.adhkar?.evening && 'Evening adhkar',
              s.adhkar?.other && (s.adhkarNote || 'Other dhikr'), s.tasbeeh > 0 && `Tasbeeh ${s.tasbeeh}`,
            ].filter(Boolean).join(' · ')}</p>
          </>
        )}
        {s.charityNote && (<><p className="label">Charity</p><p className="entry">{s.charityNote}</p></>)}
        <p className="label">Grateful for</p>
        <p className="entry">{s.gratitude || 'Nothing written.'}</p>
        <p className="label">Reflection</p>
        <p className="entry">{s.reflection || 'Nothing written.'}</p>
      </section>
    </main>
  );
}
