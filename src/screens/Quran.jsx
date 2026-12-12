import { useEffect, useState } from 'react';
import { loadQuran, saveQuran } from '../data.js';
import { CheckIcon } from '../icons.jsx';

export default function Quran({ user }) {
  const [data, setData] = useState(null);
  const [newGoal, setNewGoal] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { loadQuran(user.uid).then(setData).catch(() => setError('Could not load. Check your connection.')); }, [user.uid]);

  function update(patch) {
    setData((d) => ({ ...d, ...patch }));
    saveQuran(user.uid, patch).catch(() => setError('Could not save. Check your connection.'));
  }

  if (!data) return <main className="content"><p className="muted" role="status">{error || 'Loading…'}</p></main>;

  const juzDone = Object.values(data.juz).filter(Boolean).length;
  const goalsDone = data.goals.filter((g) => g.done).length;

  function addGoal(e) {
    e.preventDefault();
    const text = newGoal.trim();
    if (!text) return;
    update({ goals: [...data.goals, { text, done: false }] });
    setNewGoal('');
  }

  return (
    <main className="content">
      <h1 className="h1">Qur'an and Ramadan</h1>

      <section className="card dark">
        <div className="row">
          <h2 className="h2">My khatm</h2>
          <span className="muted">{juzDone} of 30 juz</span>
        </div>
        <div className="bar" role="progressbar" aria-valuemin="0" aria-valuemax="30" aria-valuenow={juzDone} aria-label="Khatm progress">
          <div style={{ width: `${Math.round((juzDone / 30) * 100)}%` }} />
        </div>
        <p className="muted">Tap a juz below when you finish it.</p>
        {juzDone === 30 && (
          <button type="button" className="link-btn" style={{ color: 'var(--gold)' }}
            onClick={() => update({ juz: {} })}>Alhamdulillah! Start a new khatm</button>
        )}
      </section>

      <section className="card">
        <h2 className="h2">Juz</h2>
        <div className="juz">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => (
            <button key={n} type="button" aria-pressed={!!data.juz[n]} aria-label={`Juz ${n}`}
              onClick={() => update({ juz: { ...data.juz, [n]: !data.juz[n] } })}>{n}</button>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="row">
          <h2 className="h2">Ramadan goals</h2>
          <span className="muted">{goalsDone} of {data.goals.length}</span>
        </div>
        <div>
          {data.goals.map((g, i) => (
            <div key={i} className="goal-row">
              <button type="button" className="goal" aria-pressed={g.done}
                onClick={() => update({ goals: data.goals.map((x, j) => (j === i ? { ...x, done: !x.done } : x)) })}>
                <span className="box">{g.done && <CheckIcon color="#fff" />}</span>
                {g.text}
              </button>
              <button type="button" className="icon-btn" aria-label={`Remove goal: ${g.text}`}
                onClick={() => update({ goals: data.goals.filter((_, j) => j !== i) })}>×</button>
            </div>
          ))}
        </div>
        <form className="add-goal" onSubmit={addGoal}>
          <label htmlFor="new-goal" style={{ position: 'absolute', left: -9999 }}>New goal</label>
          <input id="new-goal" type="text" placeholder="Add a goal" value={newGoal} onChange={(e) => setNewGoal(e.target.value)} />
          <button type="submit" className="toggle" style={{ padding: '0 16px' }}>Add</button>
        </form>
        {error && <p className="error" role="alert">{error}</p>}
      </section>
    </main>
  );
}
