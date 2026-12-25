import { PRAYERS, prayedCount, emptyDay } from '../data.js';
import { dayKey, gregorianLabel } from '../dates.js';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const LEGEND = [['full', 'All 5'], ['most', '3 or 4'], ['some', '1 or 2'], ['', 'Nothing recorded']];
const shade = (n) => (n === 5 ? 'full' : n >= 3 ? 'most' : n >= 1 ? 'some' : '');

// month is the first day of the month to show.
export default function MonthCalendar({ month, days, status, onMonth, onOpenDay }) {
  const todayKey = dayKey();
  const year = month.getFullYear();
  const m = month.getMonth();
  const total = new Date(year, m + 1, 0).getDate();
  const lead = (month.getDay() + 6) % 7; // weeks start on Monday
  const isLatest = dayKey(month).slice(0, 7) >= todayKey.slice(0, 7);

  return (
    <section className="card" aria-labelledby="cal-h">
      <div className="cal-head">
        <button type="button" aria-label="Previous month" onClick={() => onMonth(new Date(year, m - 1, 1))}>‹</button>
        <h2 id="cal-h" className="h2" aria-live="polite">{month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h2>
        <button type="button" aria-label="Next month" disabled={isLatest} onClick={() => onMonth(new Date(year, m + 1, 1))}>›</button>
      </div>
      <div className="cal">
        {WEEKDAYS.map((w) => <span key={w} className="cal-w" aria-hidden="true">{w}</span>)}
        {Array.from({ length: total }, (_, i) => {
          const d = new Date(year, m, i + 1);
          const key = dayKey(d);
          const day = days[key] || emptyDay();
          const n = prayedCount(day);
          const future = key > todayKey;
          const qadha = PRAYERS.some((p) => day.prayers[p] === 'qadha');
          return (
            <button key={key} type="button" className={`cal-day ${shade(n)}`} disabled={future}
              style={i === 0 ? { gridColumnStart: lead + 1 } : undefined}
              aria-current={key === todayKey ? 'date' : undefined}
              aria-label={future ? gregorianLabel(d) : `Open ${gregorianLabel(d)}: ${n ? `${n} of 5 prayers${qadha ? ', includes qadha' : ''}` : 'no prayers recorded'}`}
              onClick={() => onOpenDay(d)}>
              {i + 1}
              {qadha && <span className="cal-q" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      <div className="cal-legend muted small">
        {LEGEND.map(([c, label]) => <span key={label}><i className={`cal-key ${c}`} aria-hidden="true" />{label}</span>)}
        <span><i className="cal-q" aria-hidden="true" />Includes qadha</span>
      </div>
      <p className="muted small" role="status">{status || 'Tap any day to open it.'}</p>
    </section>
  );
}
