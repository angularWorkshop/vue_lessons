# Topic 4.4 - Settings Form Controls

## Task

The settings form in `src/App.vue` has a `settingsForm` state and a summary under the controls, but none of the controls is bound to the state.

1. Bind the first checkbox to `settingsForm.notificationsEnabled`: `Уведомления: Вкл` or `Уведомления: Выкл`.
2. Bind the `email` and `push` checkboxes to the `settingsForm.channels` list: `Каналы: email, push`, or `Каналы: нет` when nothing is checked.
3. Bind the `compact` / `comfortable` radio buttons to `settingsForm.layoutMode` and the select to `settingsForm.language`.
4. Every control shows the value from `settingsForm` on load and after the state changes in code.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
