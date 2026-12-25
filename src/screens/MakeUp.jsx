import { useState } from 'react';
import { PRAYERS } from '../data.js';
import { dayKey, parseKey } from '../dates.js';
import { CheckIcon } from '../icons.jsx';

function when(day) {
  if (!day) return 'No date';
  const d = parseKey(day);
  const opts = { weekday: 'long', day: 'numeric', month: 'long' };
  if (d.getFullYear() !== new Date().getFullYear()) opts.year = 'numeric';
  return d.toLocaleDateString('en-GB', opts);
}

const order = (a, b) => (a.day || '').localeCompare(b.day || '') || PRAYERS.indexOf(a.prayer) - PRAYERS.indexOf(b.prayer);

export function MakeUpList({ owed, done, gapCount, status, onBack, onReview, onTick, onUndo, onRemove, onAdd }) {
  const [adding, setAdding] = useState(false);
  const [prayer, setPrayer] = useState(PRAYERS[0]);
  const [day, setDay] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  async function add(e) {
    e.preventDefault();
    setBusy(true);
    const problem = await onAdd({ day: day || null, prayer });
    setBusy(false);
    setNote(problem || '');
    if (!problem) { setAdding(false); setDay(''); }
  }

  return (
    <main className="content">
      <button type="button" className="link-btn back" onClick={onBack}>‹ My journey</button>
      <div>
        <h1 className="h1">Prayers to make up</h1>
        <p className="lede">At your own pace. Tick each one once you've prayed it.</p>
      </div>

      {gapCount > 0 && (
        <section className="gap-note">
          <span>{gapCount === 1 ? '1 day has' : `${gapCount} days have`} prayers left at “Not yet”. Add any?</span>
          <button type="button" onClick={onReview}>Look</button>
        </section>
      )}

      <section className="card mu-list" aria-label="Your list">
        {owed.length === 0 && <p className="lede">Nothing on your list.</p>}
        {[...owed].sort(order).map((o, i) => (
          <div key={`${o.day}-${o.prayer}-${i}`} className="mu-row">
            <button type="button" className="mu-tick" aria-label={`Mark ${o.prayer}, ${when(o.day)}, as made up`} onClick={() => onTick(o)}>
              <span className="mu-box" aria-hidden="true" />
              <span><b>{o.prayer}</b><span className="muted">{when(o.day)}</span></span>
            </button>
            <button type="button" className="mu-link" aria-label={`Remove ${o.prayer}, ${when(o.day)}`} onClick={() => onRemove(o)}>Remove</button>
          </div>
        ))}
      </section>

      {adding ? (
        <form className="card" onSubmit={add}>
          <h2 className="h2">Add a prayer</h2>
          <div className="mu-picks" role="group" aria-label="Prayer">
            {PRAYERS.map((p) => <button key={p} type="button" aria-pressed={prayer === p} onClick={() => setPrayer(p)}>{p}</button>)}
          </div>
          <label htmlFor="mu-date" className="mu-label">Date, if you know it</label>
          <input id="mu-date" type="date" className="date-input" max={dayKey()} value={day} onChange={(e) => setDay(e.target.value)} />
          {note && <p className="note" role="alert">{note}</p>}
          <button type="submit" className="primary" disabled={busy}>Add to my list</button>
          <button type="button" className="link-btn center" onClick={() => { setAdding(false); setNote(''); }}>Cancel</button>
        </form>
      ) : (
        <button type="button" className="outline" onClick={() => setAdding(true)}>Add a prayer</button>
      )}

      {done.length > 0 && (
        <section className="card" aria-labelledby="mu-done-h">
          <h2 id="mu-done-h" className="h2">Made up, alhamdulillah</h2>
          {done.map((o, i) => (
            <div key={`${o.day}-${o.prayer}-${i}`} className="mu-row">
              <span className="mu-tick">
                <span className="mu-box on" aria-hidden="true"><CheckIcon color="#fff" /></span>
                <span><b>{o.prayer}</b><span className="muted">{when(o.day)}</span></span>
              </span>
              <button type="button" className="mu-link" aria-label={`Undo ${o.prayer}, ${when(o.day)}`} onClick={() => onUndo(o)}>Undo</button>
            </div>
          ))}
        </section>
      )}
      <p className="saving" role="status">{status}</p>
    </main>
  );
}

export function GapReview({ gaps, status, onBack, onAdd, onLeave }) {
  return (
    <main className="content">
      <button type="button" className="link-btn back" onClick={onBack}>‹ Prayers to make up</button>
      <div>
        <h1 className="h1">Days with gaps</h1>
        <p className="lede">On these days you marked some prayers and left others at “Not yet”. Nothing joins your list unless you add it.</p>
      </div>
      {gaps.length === 0 && <section className="card"><p className="lede">That's everything. No other days to look at.</p></section>}
      {gaps.map((g) => (
        <section key={g.day} className="card">
          <div>
            <h2 className="h2">{new Intl.ListFormat('en-GB').format(g.prayers)}</h2>
            <p className="muted">{when(g.day)}</p>
          </div>
          <div className="two">
            <button type="button" className="outline" aria-label={`Add to my list: ${when(g.day)}`} onClick={() => onAdd(g)}>Add to my list</button>
            <button type="button" className="secondary" aria-label={`Leave it: ${when(g.day)}`} onClick={() => onLeave(g)}>Leave it</button>
          </div>
        </section>
      ))}
      <p className="muted">We only look at the last 60 days. If you leave a day, we won't ask about it again or ask why. Days with no prayers marked never appear here.</p>
      <p className="saving" role="status">{status}</p>
    </main>
  );
}
