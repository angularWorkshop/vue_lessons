const THEMES = ['light', 'dark'];

export function isBrowser() {
  return typeof window !== 'undefined';
}

export function readTheme() {
  if (!isBrowser()) {
    return 'light';
  }
  try {
    const saved = window.localStorage.getItem('theme');
    return THEMES.includes(saved) ? saved : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme) {
  if (!isBrowser()) {
    return;
  }
  try {
    window.localStorage.setItem('theme', theme);
  } catch {
    // Storage is blocked or full: the theme just won't survive a reload.
  }
}

export function readViewportWidth() {
  return isBrowser() ? window.innerWidth : null;
}
