# My Islamic Diary

A free, private Islamic diary web app: five prayers (on time or qadha), dhikr counter, Qur'an pages and khatm progress, fasting, gratitude and reflections, Ramadan goals, and a journey view with a month calendar and a list of prayers to make up.

Built with React + Vite. Sign-in and data storage use Firebase (Authentication + Cloud Firestore).

## Run locally

1. `cp .env.example .env.local` and fill in the Firebase web config.
2. `npm install`
3. `npm run dev`

## Build for Hostinger

`npm run build`, then upload the contents of `dist/` (including the hidden `.htaccess`) to `public_html`.

## Firestore security rules

Paste `firestore.rules` into Firebase console > Firestore Database > Rules, then Publish. Each signed-in person can only read and write `users/{their uid}/...`.

## Data model

- `users/{uid}`: profile (`name`)
- `users/{uid}/days/{YYYY-MM-DD}`: `prayers` (`{Fajr: 'ontime' | 'qadha'}`), `dhikr` (counts by phrase), `pages`, `fasting`, `gratitude`, `reflection`
- `users/{uid}/meta/makeup`: `owed` and `done` (`[{day: 'YYYY-MM-DD' | null, prayer}]`), `left` (days with gaps the person chose to leave)
- `users/{uid}/meta/quran`: `juz` (`{1: true, ...}`), `goals` (`[{text, done}]`)
