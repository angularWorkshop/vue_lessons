# Shared preferences in Pinia

`src/App.vue` keeps the theme and density in its own state and passes them to `SettingsPanel` and `PreviewCard` through props and events. Move them into the store in `src/stores/preferences-store.js`.

## Task

1. Store getters: `isDark`, `panelClass` (`theme-<theme> density-<density>`).
2. Store actions: `toggleTheme()`, `setDensity(value)` (only `comfortable` or `compact`), `reset()`.
3. `SettingsPanel.vue` and `PreviewCard.vue` read and change the store directly, without props; `App.vue` renders them without props and puts `panelClass` on the panel.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
