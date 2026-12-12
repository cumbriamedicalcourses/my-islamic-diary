import { hadithOfTheDay } from './inspiration.js';

export default function DailyVerse({ variant = 'card' }) {
  const v = hadithOfTheDay();
  return (
    <figure className={`verse verse-${variant}`}>
      <span className="verse-label">Today's hadith</span>
      <span className="verse-intro">{v.intro}:</span>
      <blockquote>“{v.text}”</blockquote>
      <figcaption><a href={v.url} target="_blank" rel="noopener noreferrer">{v.ref}</a></figcaption>
    </figure>
  );
}
