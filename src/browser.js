// TODO: these helpers assume a browser. Make them safe where there is no window,
// no saved value, a strange saved value, or storage that throws.
export function isBrowser() {
  return true;
}

export function readTheme() {
  return localStorage.getItem('theme') ?? 'light';
}

export function saveTheme(theme) {
  localStorage.setItem('theme', theme);
}

export function readViewportWidth() {
  return window.innerWidth;
}
