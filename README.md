# Topic 4.1 - Action Panel Clicks

## Task

The action panel in `src/App.vue` has three buttons, `Запустить`, `Проверить`, `Сбросить`, and three empty functions. Nothing happens on click.

1. Connect each button to its function with `@click`: `Запустить` → `handlePrimaryAction`, `Проверить` → `handleSecondaryAction`, `Сбросить` → `resetPanel`.
2. `Запустить`: `Кликов` grows by one on every click, `Статус: active`, `Последнее действие: primary`.
3. `Проверить`: `Статус: review`, `Последнее действие: secondary`, the counter does not change.
4. `Сбросить`: status, counter and last action go back to the values from `actionPanelSeed`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
