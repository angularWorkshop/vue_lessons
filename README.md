# SSR-safe browser access

A display settings screen: the saved theme from `localStorage`, the window width and a `Switch theme` button. It works in the preview, but crashes when rendered without a browser and its first render in the browser differs from the server HTML.

## Task

1. `src/browser.js`: `isBrowser()`, `readTheme()`, `saveTheme(theme)` and `readViewportWidth()` work without `window` (`false`, `light`, nothing, `null`), ignore an unknown saved theme and never throw when storage is blocked.
2. `src/App.vue`: the first render is the same everywhere (`Theme: light`, `Width: unknown`); the saved theme and the width appear after the component is mounted; the `resize` listener is added after mounting and removed on unmount.

`tests/unit/server.test.js` runs in Node without `window`; `tests/unit/app.test.js` runs in a browser-like environment and checks hydration of the server HTML.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
