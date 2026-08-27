/**
 * WikiSuck - Local Storage & Preferences Engine
 */

const KEYS = {
  THEME: 'wikisuck_theme',
  BOOKMARKS: 'wikisuck_bookmarks',
  RECENT_SEARCHES: 'wikisuck_recent_searches',
  ACTIVE_TAB: 'wikisuck_active_tab',
  TACHOMETER_TIMERS: 'wikisuck_tachometer_timers'
};

export function getSavedTheme() {
  try {
    return localStorage.getItem(KEYS.THEME) || 'steampunk';
  } catch (e) {
    return 'steampunk';
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(KEYS.THEME, theme);
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
}

export function getBookmarks() {
  try {
    const raw = localStorage.getItem(KEYS.BOOKMARKS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function toggleBookmark(item) {
  const bookmarks = getBookmarks();
  const existingIdx = bookmarks.findIndex(b => b.id === item.id);
  let isBookmarked = false;

  if (existingIdx >= 0) {
    bookmarks.splice(existingIdx, 1);
    isBookmarked = false;
  } else {
    bookmarks.push({
      id: item.id,
      title: item.title,
      type: item.type || 'tool',
      addedAt: Date.now()
    });
    isBookmarked = true;
  }

  try {
    localStorage.setItem(KEYS.BOOKMARKS, JSON.stringify(bookmarks));
  } catch (e) {}

  return { bookmarks, isBookmarked };
}

export function isItemBookmarked(id) {
  const bookmarks = getBookmarks();
  return bookmarks.some(b => b.id === id);
}

export function getSavedTimers() {
  try {
    const raw = localStorage.getItem(KEYS.TACHOMETER_TIMERS);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export function saveCustomTimers(timers) {
  try {
    localStorage.setItem(KEYS.TACHOMETER_TIMERS, JSON.stringify(timers));
  } catch (e) {}
}
