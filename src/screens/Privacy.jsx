export default function Privacy({ go }) {
  return (
    <div className="landing">
      <header className="l-header">
        <div className="l-wrap l-header-in">
          <button type="button" className="l-link" onClick={() => go('')}>← Back to home</button>
        </div>
      </header>
      <main className="l-wrap l-narrow legal">
        <h1>Privacy policy</h1>
        <p className="muted">Last updated: 25 December 2026</p>
        <p>My Islamic Diary ("we") is run by Syed Rahil. This page explains what we collect, why, and your rights under UK data protection law (UK GDPR).</p>
        <h2>What we collect</h2>
        <ul>
          <li><b>Account details:</b> your name, email address, and if you sign in with Google, your Google account name.</li>
          <li><b>Your diary:</b> what you record in the app, such as prayers, prayers you choose to make up, night prayer, dhikr and tasbeeh counts, Qur'an pages, fasting, charity notes, gratitude, reflections and goals.</li>
        </ul>
        <h2>Your location</h2>
        <p>If you choose to see prayer times, your browser shares your approximate location with the app. It is saved only on your own device to calculate the times, and is not sent to us or stored in your account.</p>
        <h2>Why we collect it</h2>
        <p>Only to provide the diary to you: to let you sign in and to save and show your own entries. We do not sell your data, show ads, or use your entries for marketing.</p>
        <h2>Who can see it</h2>
        <p>Only you. Your entries are linked to your account and protected by security rules so that no other user can read them.</p>
        <h2>Where it is stored</h2>
        <p>Your account and diary are stored with Google Firebase (Authentication and Cloud Firestore), which acts as our data processor. The website itself is hosted by Hostinger.</p>
        <h2>How long we keep it</h2>
        <p>For as long as you keep your account. If you ask us to delete your account, we delete your account and diary.</p>
        <h2>Your rights</h2>
        <p>You can ask for a copy of your data, ask us to correct or delete it, or complain to the Information Commissioner's Office (ico.org.uk). To make a request, email <a href="mailto:syedsabr@gmail.com">syedsabr@gmail.com</a>.</p>
        <h2>Cookies</h2>
        <p>We only use the storage needed to keep you signed in and to let the diary work offline. We do not use advertising or tracking cookies.</p>
        <h2>The guide video</h2>
        <p>The home page has a guide video hosted on YouTube. Nothing loads from YouTube until you press play. When you do, the video plays from youtube-nocookie.com and YouTube's own privacy policy applies.</p>
      </main>
    </div>
  );
}
