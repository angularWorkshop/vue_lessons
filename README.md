# Theme Context with provide/inject

## Task

`src/App.vue` keeps the screen theme in `themeState` (`mode`, `accent`) and has a `Toggle theme` button. The theme is shown by `ThemeBadge` (`src/components/ThemeBadge.vue`), which sits inside `ThemePanel` (`src/components/ThemePanel.vue`). Right now the badge shows a fixed theme and never changes.

1. `App.vue` provides `themeState` under the `'theme-context'` key. `ThemePanel` stays without props.
2. `toggleTheme` switches `light` ↔ `dark`; dark mode uses the `amber` accent, light mode uses `sky`.
3. `ThemeBadge` injects the theme, shows `Theme: <mode> / <accent>` and gets the mode as a class next to `badge`. Outside any screen it uses `light` / `sky` as the default, without warnings.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
