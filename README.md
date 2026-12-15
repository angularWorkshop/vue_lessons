# Topic 5.1 - Orders Screen States

## Task

The orders screen in `src/App.vue` has four mode buttons (`Loading`, `Empty`, `Error`, `Success`), a `Help` button, a help panel and four blocks: `Загрузка...`, `Нет заказов`, `Не удалось загрузить данные` and the order list. Right now all four blocks are on the screen at once, and `Help` does not hide the panel.

1. Show only the block that matches `screen.mode` with `v-if`, `v-else-if` and `v-else`. The others must not be in the page.
2. Hide the help panel with `v-show` bound to `screen.helpVisible`: `Help` hides it and shows it again, the panel element stays in the page.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
