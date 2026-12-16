import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, firebaseReady } from './firebase.js';
import Auth from './screens/Auth.jsx';
import Landing from './screens/Landing.jsx';
import Privacy from './screens/Privacy.jsx';
import Today from './screens/Today.jsx';
import Quran from './screens/Quran.jsx';
import Journey from './screens/Journey.jsx';
import { dayKey } from './dates.js';
import { CalendarIcon, BookIcon, ChartIcon } from './icons.jsx';

const TABS = [
  { id: 'today', label: 'Today', Icon: CalendarIcon },
  { id: 'quran', label: "Qur'an", Icon: BookIcon },
  { id: 'journey', label: 'Journey', Icon: ChartIcon },
];

export default function App() {
  const [user, setUser] = useState(undefined);
  const [tab, setTab] = useState('today');
  const [viewDate, setViewDate] = useState(null);
  const openDay = (d) => { setViewDate(d && dayKey(d) !== dayKey() ? d : null); setTab('today'); window.scrollTo(0, 0); };
  const [route, setRoute] = useState(() => window.location.hash.slice(1));

  useEffect(() => {
    const onHash = () => { setRoute(window.location.hash.slice(1)); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const go = (r) => { window.location.hash = r; if (!r) setRoute(''); };

  useEffect(() => (firebaseReady ? onAuthStateChanged(auth, setUser) : undefined), []);

  if (!firebaseReady) return <p className="content">The app isn't connected to Firebase yet. Add the settings in .env.local.</p>;
  if (user === undefined) return <p className="content muted" role="status">Loading…</p>;
  if (route === 'privacy') return <Privacy go={go} />;
  if (!user) {
    if (route === 'signup' || route === 'login') return <Auth key={route} mode={route} go={go} />;
    return <Landing go={go} />;
  }

  return (
    <div className="shell">
      {tab === 'today' && (() => { const d = viewDate || new Date(); return <Today key={dayKey(d)} user={user} date={d} onDate={openDay} />; })()}
      {tab === 'quran' && <Quran user={user} />}
      {tab === 'journey' && <Journey user={user} onOpenDay={openDay} />}
      <nav className="nav" aria-label="Main">
        <div className="nav-inner">
          {TABS.map(({ id, label, Icon }) => (
            <button key={id} type="button" aria-current={tab === id ? 'page' : undefined}
              onClick={() => { setTab(id); if (id === 'today') setViewDate(null); window.scrollTo(0, 0); }}>
              <Icon />{label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
