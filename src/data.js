import { doc, getDoc, setDoc, serverTimestamp, collection, query, where, getDocs, documentId, writeBatch } from 'firebase/firestore';
import { db } from './firebase.js';

export const PRAYERS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

export const emptyDay = () => ({
  prayers: {}, tasbeeh: 0, adhkar: {}, adhkarNote: '', night: {}, pages: 0, fasting: false, charity: false, charityNote: '', gratitude: '', reflection: '',
});

const dayRef = (uid, key) => doc(db, 'users', uid, 'days', key);
const makeUpRef = (uid) => doc(db, 'users', uid, 'meta', 'makeup');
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

// Prayers the person has chosen to make up. Nothing is ever added for them.
//   owed: [{ day: 'YYYY-MM-DD' | null, prayer }]   null means they don't know the date
//   done: the most recent ones made up, newest first
//   left: days with gaps they chose to leave, so we don't ask about them again
export async function loadMakeUp(uid) {
  const snap = await getDoc(makeUpRef(uid));
  const data = snap.exists() ? snap.data() : {};
  return { owed: data.owed || [], done: data.done || [], left: data.left || [] };
}

// Saves the list and, when a prayer was ticked or undone, that prayer on its day.
export function saveMakeUp(uid, makeUp, mark) {
  const batch = writeBatch(db);
  batch.set(makeUpRef(uid), { ...makeUp, updatedAt: serverTimestamp() }, { merge: true });
  if (mark?.day) {
    batch.set(dayRef(uid, mark.day), { prayers: { [mark.prayer]: mark.status }, updatedAt: serverTimestamp() }, { merge: true });
  }
  return batch.commit();
}

export function saveProfile(uid, profile) {
  return setDoc(doc(db, 'users', uid), { ...profile, updatedAt: serverTimestamp() }, { merge: true });
}

export const prayedCount = (day) => PRAYERS.filter((p) => day.prayers?.[p]).length;

export const samePrayer = (a, b) => a.day === b.day && a.prayer === b.prayer;

// Days with some prayers marked and others left at "not yet". Days with nothing
// marked are left out: a blank day may just mean the diary wasn't used.
export function daysWithGaps(days, makeUp, fromKey, todayKey) {
  const listed = [...makeUp.owed, ...makeUp.done];
  return Object.keys(days).sort()
    .filter((k) => k >= fromKey && k < todayKey && !makeUp.left.includes(k) && prayedCount(days[k]) > 0)
    .map((day) => ({
      day,
      prayers: PRAYERS.filter((prayer) => !days[day].prayers[prayer] && !listed.some((o) => samePrayer(o, { day, prayer }))),
    }))
    .filter((g) => g.prayers.length > 0);
}
