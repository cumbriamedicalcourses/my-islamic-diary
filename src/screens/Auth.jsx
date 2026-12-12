import { useState } from 'react';
import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup,
  sendPasswordResetEmail, updateProfile,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase.js';
import { saveProfile } from '../data.js';
import { StarMark } from '../icons.jsx';

const MESSAGES = {
  'auth/email-already-in-use': 'An account with this email already exists. Try logging in.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/weak-password': 'Please use a password of at least 8 characters.',
  'auth/invalid-credential': 'That email and password do not match.',
  'auth/too-many-requests': 'Too many attempts. Please wait a minute and try again.',
  'auth/popup-closed-by-user': 'Google sign-in was closed before it finished.',
};
const friendly = (e) => MESSAGES[e.code] || 'Something went wrong. Please try again.';

export default function Auth({ mode: initialMode = 'signup', go }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const signup = mode === 'signup';

  async function submit(e) {
    e.preventDefault();
    setError(''); setNote('');
    if (signup && password.length < 8) { setError('Please use a password of at least 8 characters.'); return; }
    setBusy(true);
    try {
      if (signup) {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (name.trim()) await updateProfile(cred.user, { displayName: name.trim() });
        await saveProfile(cred.user.uid, { name: name.trim() });
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (err) { setError(friendly(err)); }
    setBusy(false);
  }

  async function google() {
    setError(''); setNote('');
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      await saveProfile(cred.user.uid, { name: cred.user.displayName || '' });
    } catch (err) { setError(friendly(err)); }
  }

  async function reset() {
    setError(''); setNote('');
    if (!email.trim()) { setError('Type your email above first, then press "Forgot password?" again.'); return; }
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setNote('If that email has an account, a reset link is on its way.');
    } catch (err) { setError(friendly(err)); }
  }

  return (
    <div className="shell">
      <header className="auth-hero">
        {go && <button type="button" className="auth-back" onClick={() => go('')}>← Home</button>}
        <StarMark />
        <h1>My Islamic Diary</h1>
        <p>Your prayers, Qur'an, dhikr, fasts and reflections, gently kept in one place. Free for everyone.</p>
      </header>
      <form className="auth-form" onSubmit={submit}>
        <h2 className="h2" style={{ fontSize: 22 }}>{signup ? 'Create your free account' : 'Welcome back'}</h2>
        {signup && (
          <label className="field">Name
            <input type="text" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
        )}
        <label className="field">Email
          <input type="email" autoComplete="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="field">Password
          <input type="password" autoComplete={signup ? 'new-password' : 'current-password'} required
            placeholder={signup ? 'At least 8 characters' : 'Your password'} value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        {note && <p className="note" role="status">{note}</p>}
        <button className="primary" type="submit" disabled={busy}>{busy ? 'Please wait…' : signup ? 'Create account' : 'Log in'}</button>
        {!signup && <button type="button" className="link-btn center" onClick={reset}>Forgot password?</button>}
        <div className="or">or</div>
        <button type="button" className="secondary" onClick={google}>Continue with Google</button>
        <p className="center muted" style={{ fontSize: 14 }}>
          {signup ? 'Already have an account? ' : 'New here? '}
          <button type="button" className="link-btn" style={{ padding: 0 }} onClick={() => { setMode(signup ? 'login' : 'signup'); setError(''); setNote(''); }}>
            {signup ? 'Log in' : 'Create an account'}
          </button>
        </p>
        <p className="center muted small">Only you can see your diary entries.</p>
      </form>
    </div>
  );
}
