import { useEffect, useState } from 'react';
import { PRAYERS, loadDay, loadDays, loadMakeUp, saveMakeUp, daysWithGaps, samePrayer, prayedCount, emptyDay } from '../data.js';
import { dayKey, addDays, parseKey, gregorianLabel } from '../dates.js';
import MonthCalendar from './MonthCalendar.jsx';
import { MakeUpList, GapReview } from './MakeUp.jsx';

// How far back the streak and the days with gaps look.
const LOOK_BACK = 60;
const KEEP_DONE = 10;
const monthStart = (d) => new Date(d.getFullYear(), d.getMonth(), 1);

export default function Journey({ user, nav, open, replace, onOpenDay }) {
  const [days, setDays] = useState(null);
  const [makeUp, setMakeUp] = useState(null);
  const [makeUpFailed, setMakeUpFailed] = useState(false);
  const [loadedMonths, setLoadedMonths] = useState({});
  const [saveState, setSaveState] = useState('');
  const today = new Date();
  const view = nav.view || 'journey';
  const month = nav.month ? parseKey(nav.month) : monthStart(today);
  const setMonth = (d) => replace({ ...nav, month: dayKey(d) });
  const todayKey = dayKey(today);
  const fromKey = dayKey(addDays(today, -LOOK_BACK));

  useEffect(() => {
    let live = true;
    const recent = loadDays(user.uid, fromKey, todayKey).catch(() => ({}));
    recent.then((d) => { if (live) setDays((old) => ({ ...old, ...d })); });
    loadMakeUp(user.uid).then(async (m) => {
      // Listed prayers can be older than the days loaded above.
      const older = [...new Set(m.owed.map((o) => o.day).filter((k) => k && k < fromKey))];
      const loaded = await Promise.all(older.map((k) => loadDay(user.uid, k)));
      await recent;
      if (!live) return;
      setDays((old) => ({ ...old, ...Object.fromEntries(older.map((k, i) => [k, loaded[i]])) }));
      setMakeUp(m);
    }).catch(() => { if (live) setMakeUpFailed(true); });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.uid]);

  // Months that start before the look-back window are fetched when opened.
  const monthKey = dayKey(month);
  const needsMonth = monthKey < fromKey && loadedMonths[monthKey] !== 'done';
  useEffect(() => {
    if (!needsMonth) return undefined;
    let live = true;
    const end = dayKey(new Date(month.getFullYear(), month.getMonth() + 1, 0));
    loadDays(user.uid, monthKey, end)
      .then((d) => { if (live) { setDays((old) => ({ ...d, ...old })); setLoadedMonths((l) => ({ ...l, [monthKey]: 'done' })); } })
      .catch(() => { if (live) setLoadedMonths((l) => ({ ...l, [monthKey]: 'failed' })); });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.uid, monthKey, needsMonth]);

  if (!days) return <main className="content"><p className="muted" role="status">Loading…</p></main>;

  const get = (d) => days[dayKey(d)] || emptyDay();
  const go = (v) => { setSaveState(''); open({ tab: 'journey', view: v }); };
  const back = () => { setSaveState(''); window.history.back(); };

  // A prayer since marked on its own day page no longer needs making up.
  const stillOwed = (o) => !o.day || !days[o.day]?.prayers[o.prayer];
  const owed = makeUp ? makeUp.owed.filter(stillOwed) : [];
  const gaps = makeUp ? daysWithGaps(days, makeUp, fromKey, todayKey) : [];

  function save(patch, mark) {
    const next = { ...makeUp, owed, ...patch };
    setMakeUp(next);
    if (mark?.day) {
      setDays((old) => {
        const day = old[mark.day] || emptyDay();
        return { ...old, [mark.day]: { ...day, prayers: { ...day.prayers, [mark.prayer]: mark.status } } };
      });
    }
    setSaveState('Saving…');
    saveMakeUp(user.uid, next, mark).then(() => setSaveState('Saved')).catch(() => setSaveState('Could not save. Check your connection.'));
  }

  const tick = (o) => save(
    { owed: owed.filter((x) => x !== o), done: [o, ...makeUp.done].slice(0, KEEP_DONE) },
    { ...o, status: 'qadha' },
  );
  const undo = (o) => save({ done: makeUp.done.filter((x) => x !== o), owed: [...owed, o] }, { ...o, status: null });
  // Removing a prayer also stops its day being suggested again.
  const remove = (o) => save({
    owed: owed.filter((x) => x !== o),
    left: o.day && !makeUp.left.includes(o.day) ? [...makeUp.left, o.day] : makeUp.left,
  });

  // Returns a message when the prayer can't be added.
  async function add(o) {
    if (o.day) {
      if (o.day > todayKey) return 'Please choose today or an earlier date.';
      if (owed.some((x) => samePrayer(x, o))) return 'That prayer is already on your list.';
      let day = days[o.day];
      if (!day) {
        try { day = await loadDay(user.uid, o.day); } catch { return 'Could not check that day. Check your connection.'; }
        setDays((old) => ({ ...old, [o.day]: day }));
      }
      if (day.prayers[o.prayer]) return `${o.prayer} is already marked as prayed on that day.`;
    }
    save({ owed: [...owed, o], done: o.day ? makeUp.done.filter((x) => !samePrayer(x, o)) : makeUp.done });
    return '';
  }

  if (view !== 'journey' && !makeUp) {
    return <main className="content"><p className="muted" role="status">{makeUpFailed ? "Your list couldn't be loaded. Check your connection and open Journey again." : 'Loading…'}</p></main>;
  }
  if (view === 'list') {
    return <MakeUpList owed={owed} done={makeUp.done} gapCount={gaps.length} status={saveState}
      onBack={back} onReview={() => go('gaps')} onTick={tick} onUndo={undo} onRemove={remove} onAdd={add} />;
  }
  if (view === 'gaps') {
    return <GapReview gaps={gaps} status={saveState} onBack={back}
      onAdd={(g) => save({ owed: [...owed, ...g.prayers.map((prayer) => ({ day: g.day, prayer }))] })}
      onLeave={(g) => save({ left: [...makeUp.left, g.day] })} />;
  }

  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));

  // Streak: consecutive days with all five prayers, counting back from today
  // (today only counts once it is complete, so an unfinished today doesn't break it).
  let streak = 0;
  for (let i = prayedCount(get(today)) === 5 ? 0 : 1; i <= LOOK_BACK; i++) {
    if (prayedCount(get(addDays(today, -i))) === 5) streak++; else break;
  }
  const pagesWeek = week.reduce((s, d) => s + (get(d).pages || 0), 0);
  const monthPrefix = todayKey.slice(0, 7);
  const fastsMonth = Object.entries(days).filter(([k, v]) => k.startsWith(monthPrefix) && v.fasting).length;

  let monthStatus = '';
  if (needsMonth) monthStatus = loadedMonths[monthKey] === 'failed' ? 'Could not load this month. Check your connection.' : 'Loading…';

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
              <button key={i} type="button" className="day" aria-current={i === 6 ? 'date' : undefined}
                aria-label={`Open ${gregorianLabel(d)}: ${prayedCount(day)} of 5 prayers`}
                onClick={() => onOpenDay(d)}>
                {d.toLocaleDateString('en-GB', { weekday: 'short' })}
                <span className="dots" aria-hidden="true">
                  {PRAYERS.map((p) => <span key={p} className={day.prayers[p] || ''} />)}
                </span>
              </button>
            );
          })}
        </div>
        <p className="muted small">Each dot is one prayer: green on time, gold qadha.</p>
      </section>

      <MonthCalendar month={month} days={days} status={monthStatus} onMonth={setMonth} onOpenDay={onOpenDay} />

      <section className="card" aria-labelledby="makeup-h">
        <h2 id="makeup-h" className="h2">Prayers to make up</h2>
        {makeUpFailed && <p className="lede">Your list couldn't be loaded. Check your connection and open Journey again.</p>}
        {!makeUp && !makeUpFailed && <p className="lede">Loading…</p>}
        {makeUp && (
          <>
            <p className="lede">{owed.length ? `${owed.length} ${owed.length === 1 ? 'prayer' : 'prayers'} on your list, to pray at your own pace.` : 'Nothing on your list.'}</p>
            <button type="button" className="outline" onClick={() => go('list')}>Open my list</button>
          </>
        )}
      </section>
    </main>
  );
}
