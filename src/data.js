import { doc, getDoc, setDoc, serverTimestamp, collection, query, where, getDocs, documentId } from 'firebase/firestore';
import { db } from './firebase.js';

export const PRAYERS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

export const emptyDay = () => ({
  prayers: {}, tasbeeh: 0, adhkar: {}, adhkarNote: '', night: {}, pages: 0, fasting: false, charity: false, charityNote: '', gratitude: '', reflection: '',
});

const dayRef = (uid, key) => doc(db, 'users', uid, 'days', key);
const quranRef = (uid) => doc(db, 'users', uid, 'meta', 'quran');

export async function loadDay(uid, key) {
  const snap = await getDoc(dayRef(uid, key));
  return snap.exists() ? { ...emptyDay(), ...snap.data() } : emptyDay();
}

export function saveDay(uid, key, patch) {
  return setDoc(dayRef(uid, key), { ...patch, updatedAt: serverTimestamp() }, { merge: true });
}

export async function loadDays(uid, fromKey, toKey) {
  const q = query(
    collection(db, 'users', uid, 'days'),
    where(documentId(), '>=', fromKey),
    where(documentId(), '<=', toKey),
  );
  const snap = await getDocs(q);
  const out = {};
  snap.forEach((d) => { out[d.id] = { ...emptyDay(), ...d.data() }; });
  return out;
}

export const DEFAULT_GOALS = [
  "Finish the whole Qur'an",
  'Pray Taraweeh every night',
  'Give charity every day',
  "Learn one new du'a each week",
].map((text) => ({ text, done: false }));

export async function loadQuran(uid) {
  const snap = await getDoc(quranRef(uid));
  const data = snap.exists() ? snap.data() : {};
  return { juz: data.juz || {}, goals: data.goals || DEFAULT_GOALS };
}

export function saveQuran(uid, patch) {
  return setDoc(quranRef(uid), { ...patch, updatedAt: serverTimestamp() }, { merge: true });
}

export function saveProfile(uid, profile) {
  return setDoc(doc(db, 'users', uid), { ...profile, updatedAt: serverTimestamp() }, { merge: true });
}

export const prayedCount = (day) => PRAYERS.filter((p) => day.prayers?.[p]).length;
