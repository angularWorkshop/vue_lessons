# Topic 2.2 - Status Card Bindings

## Task

The status card in `src/App.vue` keeps its state in the reactive `card`. The buttons `Отметить проверенным`, `Закрепить` and `Компактный вид` already change it, but the card looks the same.

1. Keep the static class `status-card` on `<section>` and add the classes from state: `status-card--warning` while `card.status` is `'warning'`, `status-card--pinned` while `card.isPinned`, `status-card--compact` while `card.isCompact`.
2. Bind `data-status` to `card.status` and `aria-label` to `card.ariaLabel`.
3. Bind `aria-pressed` of `Закрепить` to `card.isPinned` and of `Компактный вид` to `card.isCompact`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
