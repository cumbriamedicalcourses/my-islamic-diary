import { useState } from 'react';
import DailyVerse from '../DailyVerse.jsx';
import { StarMark, CheckIcon } from '../icons.jsx';

const ic = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const VIDEO_ID = 'B0iBIuqvIhw';
function VideoGuide() {
  const [play, setPlay] = useState(false);
  return (
    <div className="video-guide">
      <div className="video-frame">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
            title="How to use My Islamic Diary"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className="video-cover" onClick={() => setPlay(true)}>
            <StarMark size={56} />
            <span className="video-play" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
            <span className="video-label">Watch the guide</span>
            <span className="video-meta">3 min 45 s · includes adding the app to your home screen</span>
          </button>
        )}
      </div>
      <p className="video-note">The video plays from YouTube. <a href={`https://youtu.be/${VIDEO_ID}`} target="_blank" rel="noopener noreferrer">Open on YouTube</a></p>
    </div>
  );
}

const FEATURES = [
  { title: 'Five daily prayers', body: 'Mark each prayer as on time or qadha, and record your night prayer and Witr.',
    icon: <svg {...ic}><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></svg> },
  { title: "Qur'an and khatm", body: 'Log the pages you read each day and tick off all 30 juz towards your next khatm.',
    icon: <svg {...ic}><path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5z" /><path d="M12 6v14" /></svg> },
  { title: 'Dhikr and tasbeeh', body: 'Tick off your morning and evening adhkar, note any other dhikr, and count tasbeeh with a single tap.',
    icon: <svg {...ic}><circle cx="12" cy="5" r="2" /><circle cx="6" cy="10" r="2" /><circle cx="18" cy="10" r="2" /><circle cx="8" cy="17" r="2" /><circle cx="16" cy="17" r="2" /></svg> },
  { title: 'Fasting', body: 'Keep a record of Ramadan, Sunnah and make-up fasts.',
    icon: <svg {...ic}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg> },
  { title: 'Charity', body: 'Note the sadaqah you give, big or small, and remember the good you have done.',
    icon: <svg {...ic}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" /></svg> },
  { title: 'Gratitude and reflection', body: 'Write a few words of shukr and reflect on your day with Allah.',
    icon: <svg {...ic}><path d="M4 20h4L19 9l-4-4L4 16v4z" /><path d="M13 7l4 4" /></svg> },
  { title: 'Ramadan goals', body: 'Set your own goals for the blessed month and check them off as you go.',
    icon: <svg {...ic}><path d="M4 6h16M4 12h16M4 18h10" /></svg> },
  { title: 'Your journey', body: 'See your week at a glance, your prayer streak, and past entries.',
    icon: <svg {...ic}><path d="M4 19V9M10 19V5M16 19v-7M22 19H2" /></svg> },
];
const FAQ = [
  { q: 'Is it really free?', a: 'Yes. My Islamic Diary is a premium membership that is free forever, with no ads on the website.' },
  { q: 'Who can see my diary?', a: 'Only you. Your entries are stored securely and are linked to your account, so nobody else can read them.' },
  { q: 'Do I need to download an app?', a: 'No. It works in the browser on any phone, tablet or computer. On your phone you can add it to your home screen so it opens like an app.' },
  { q: 'Does it show the Hijri date?', a: 'Yes. Each day shows both the Gregorian and the Hijri date.' },
];

function PhonePreview() {
  return (
    <div className="phone" role="img" aria-label="Preview of the Today screen: prayers, dhikr counter and Qur'an pages">
      <div className="phone-screen" aria-hidden="true">
        <p className="muted small">Today · Hijri date</p>
        <p className="phone-h">Assalamu alaikum</p>
        <div className="card" style={{ padding: 12, gap: 8 }}>
          <div className="row"><b style={{ fontFamily: 'Outfit', fontSize: 14 }}>Prayers</b><span className="muted small">4 of 5</span></div>
          <div className="prayers">
            {[['Fajr', 'ontime'], ['Dhuhr', 'ontime'], ['Asr', 'qadha'], ['Maghrib', 'ontime'], ['Isha', '']].map(([n, st]) => (
              <span key={n} className={`prayer ${st}`} style={{ minHeight: 60, fontSize: 9 }}>
                <span className="dot" style={{ width: 16, height: 16 }}>{st === 'ontime' && <CheckIcon />}{st === 'qadha' && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 6v6l4 2" /></svg>}</span>{n}
              </span>
            ))}
          </div>
        </div>
        <div className="card dark" style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <div style={{ flex: 1 }}><b style={{ fontFamily: 'Outfit', fontSize: 14 }}>Tasbeeh</b><p className="phone-count">21<span> / 33</span></p></div>
          <span className="tap" style={{ width: 56, height: 56, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Tap</span>
        </div>
        <div className="two" style={{ gap: 8 }}>
          <div className="card" style={{ padding: 12, gap: 4 }}><b style={{ fontFamily: 'Outfit', fontSize: 13 }}>Qur'an</b><span className="big" style={{ fontSize: 20 }}>6</span><span className="muted small">pages</span></div>
          <div className="card" style={{ padding: 12, gap: 4 }}><b style={{ fontFamily: 'Outfit', fontSize: 13 }}>Charity</b><span className="muted small">Gave sadaqah today</span></div>
        </div>
      </div>
    </div>
  );
}

export default function Landing({ go }) {
  return (
    <div className="landing">
      <a className="skip" href="#main">Skip to content</a>
      <header className="l-header">
        <div className="l-wrap l-header-in">
          <a href="#" className="brand" onClick={(e) => { e.preventDefault(); go(''); }}><StarMark size={28} /><span>My Islamic Diary</span></a>
          <nav className="l-actions" aria-label="Account">
            <button type="button" className="l-link" onClick={() => go('login')}>Log in</button>
            <button type="button" className="l-btn" onClick={() => go('signup')}>Sign up free</button>
          </nav>
        </div>
      </header>

      <main id="main">
        <div className="l-wrap l-verse"><DailyVerse variant="banner" /></div>

        <section className="l-wrap hero">
          <div className="hero-copy">
            <p className="pill">Premium membership · Free forever · No ads</p>
            <h1>A gentle diary for your deen</h1>
            <p className="lead">Track your prayers, Qur'an, dhikr, fasts and charity, and write a few words of gratitude each day. Private, simple, and made for every Muslim.</p>
            <div className="hero-ctas">
              <button type="button" className="l-btn l-btn-lg" onClick={() => go('signup')}>Start your diary, free</button>
              <button type="button" className="l-btn-ghost l-btn-lg" onClick={() => go('login')}>I already have an account</button>
            </div>
          </div>
          <PhonePreview />
        </section>

        <section className="l-section" aria-labelledby="features-h">
          <div className="l-wrap">
            <h2 id="features-h" className="l-h2">Everything you want to keep track of</h2>
            <p className="l-sub">One calm page for each day. Fill it in a minute, or take your time.</p>
            <ul className="features">
              {FEATURES.map((f) => (
                <li key={f.title} className="feature">
                  <span className="f-icon">{f.icon}</span>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="l-section l-alt" aria-labelledby="how-h">
          <div className="l-wrap">
            <h2 id="how-h" className="l-h2">How it works</h2>
            <ol className="steps">
              <li><span className="num">1</span><h3>Create your free account</h3><p>Sign up with your email or Google in under a minute.</p></li>
              <li><span className="num">2</span><h3>Fill in your day</h3><p>Tap your prayers, tick your dhikr, log your Qur'an and charity.</p></li>
              <li><span className="num">3</span><h3>Look back and grow</h3><p>See your week, your streaks and your reflections, and keep going.</p></li>
            </ol>
            <h3 className="video-h">Watch how it works</h3>
            <p className="l-sub" style={{ marginBottom: 24 }}>A short tour of every feature, and how to save the diary to your phone's home screen so it opens like an app.</p>
            <VideoGuide />
          </div>
        </section>

        <section className="l-section" aria-labelledby="private-h">
          <div className="l-wrap private">
            <div>
              <h2 id="private-h" className="l-h2">Your diary is yours alone</h2>
              <p className="l-sub" style={{ textAlign: 'left', margin: 0 }}>What you write between you and Allah stays private.</p>
            </div>
            <ul className="checks">
              <li><CheckIcon color="#0F5E4E" /> Only you can see your entries</li>
              <li><CheckIcon color="#0F5E4E" /> No ads, ever</li>
              <li><CheckIcon color="#0F5E4E" /> Works on any phone, tablet or computer</li>
              <li><CheckIcon color="#0F5E4E" /> Add it to your home screen, no app store needed</li>
            </ul>
          </div>
        </section>

        <section className="l-section l-alt" aria-labelledby="faq-h">
          <div className="l-wrap l-narrow">
            <h2 id="faq-h" className="l-h2">Questions</h2>
            {FAQ.map((f) => (
              <details key={f.q} className="faq">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="l-cta">
          <div className="l-wrap l-narrow">
            <StarMark size={44} />
            <h2>Begin today, in sha Allah</h2>
            <p>Your premium membership is free forever.</p>
            <button type="button" className="l-btn l-btn-gold l-btn-lg" onClick={() => go('signup')}>Start your diary, free</button>
          </div>
        </section>
      </main>

      <footer className="l-footer">
        <div className="l-wrap l-footer-in">
          <span>© {new Date().getFullYear()} My Islamic Diary</span>
          <span style={{ display: 'flex', gap: 20 }}><a href="mailto:syedsabr@gmail.com">Contact</a>
          <a href="#privacy" onClick={(e) => { e.preventDefault(); go('privacy'); }}>Privacy policy</a></span>
        </div>
      </footer>
    </div>
  );
}
