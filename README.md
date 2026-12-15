# Topic 4.1 - Dropdown Event Modifiers

## Task

The command dropdown in `src/App.vue` already has all functions. Only the event listeners in the template are wrong: the list opens on any key, Enter in the field reloads the page, Escape does nothing, and `Выбрать` closes the list it lives in.

1. The input opens the dropdown only on Enter and closes it on Escape.
2. Submitting the form calls `applySelection` and does not reload the page.
3. A click on `Выбрать` selects `Vue Fundamentals` and does not reach the shell, so the dropdown stays open.
4. A click anywhere else in the shell still closes the dropdown.

Use event modifiers in the template; do not change the functions.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
