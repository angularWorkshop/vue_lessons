# Topic 2.2 - Theme Panel Bindings

## Task

The theme panel in `src/App.vue` keeps its theme in the reactive `themePanel`. The buttons `Светлая` and `Тёмная` already switch the mode and the colors, but the panel keeps its look.

1. Keep the class `theme-panel` on `<section>` and add the mode class `theme-panel--<mode>` built from `themePanel.mode`.
2. Bind the inline styles of `<section>`: background from `surfaceColor`, text color from `textColor`, border color from `accentColor`.
3. Paint the `.eyebrow` text and the `.cta` button background with `accentColor`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
