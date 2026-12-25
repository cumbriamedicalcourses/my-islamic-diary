import { useCallback, useEffect, useState } from 'react';

// Which page is showing, kept in the browser's history so that the phone's back
// button goes to the previous page instead of closing the app.
//   { tab: 'today', date: 'YYYY-MM-DD' }      no date means today
//   { tab: 'journey', view: 'list' | 'gaps', month: 'YYYY-MM-DD' }
const HOME = { tab: 'today' };
const current = () => window.history.state?.nav || HOME;
const same = (a, b) => a.tab === b.tab && a.date === b.date && a.view === b.view;

export function useNav() {
  const [nav, setNav] = useState(current);

  useEffect(() => {
    const onPop = () => setNav(current());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Opens a page as a new step that back returns from.
  const open = useCallback((next) => {
    if (!same(next, current())) window.history.pushState({ nav: next }, '');
    setNav(next);
    window.scrollTo(0, 0);
  }, []);

  // Changes the current page without adding a step.
  const replace = useCallback((next, url) => {
    window.history.replaceState({ nav: next }, '', url);
    setNav(next);
  }, []);

  return { nav, open, replace, home: HOME };
}
