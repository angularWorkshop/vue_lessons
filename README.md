# Save user preferences and restore them on startup

`src/stores/ui-store.js` keeps the theme (`light`, `dark`) and the density (`comfortable`, `compact`). `src/App.vue` shows them and has the `Toggle theme`, `Comfortable`, `Compact` and `Reset` buttons. After a reload everything goes back to the defaults.

## Task

1. Action `restore()` reads JSON from `localStorage` under `STORAGE_KEY` (`ui-preferences`). Broken JSON, a missing field or an unknown value keeps that field's default.
2. Function `persistUi(store)` saves `{ theme, density }` after every change of the store, including `$patch`.
3. In `src/main.js` call both before mounting, so the first render already shows the saved values. Starting the app writes nothing.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
