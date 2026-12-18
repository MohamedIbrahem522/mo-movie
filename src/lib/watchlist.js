const KEY = 'mo-movie:watchlist';
export const WATCHLIST_EVENT = 'mo-watchlist-change';

export function readWatchlist() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

export function writeWatchlist(items) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(WATCHLIST_EVENT));
  } catch (e) {
    /* storage full or blocked: nothing we can do, the list just stays as it was */
  }
}

export function isSaved(id) {
  return readWatchlist().some((m) => String(m.id) === String(id));
}

export function toggleSaved(movie) {
  const items = readWatchlist();
  const exists = items.some((m) => String(m.id) === String(movie.id));
  const next = exists
    ? items.filter((m) => String(m.id) !== String(movie.id))
    : [{ ...movie }, ...items];
  writeWatchlist(next);
  return !exists;
}

export function removeSaved(id) {
  writeWatchlist(readWatchlist().filter((m) => String(m.id) !== String(id)));
}
