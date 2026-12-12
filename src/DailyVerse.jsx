import { verseOfTheDay } from './inspiration.js';

export default function DailyVerse({ variant = 'card' }) {
  const v = verseOfTheDay();
  return (
    <figure className={`verse verse-${variant}`}>
      <span className="verse-label">Today's inspiration</span>
      <blockquote>“{v.text}”</blockquote>
      <figcaption>Qur'an, {v.ref}</figcaption>
    </figure>
  );
}
