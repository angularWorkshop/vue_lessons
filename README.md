# Several stores in one admin screen

`src/App.vue` uses three stores: filters, selection and permissions. Editing is allowed only for a selected item in advanced mode.

## Task

In `src/stores/permissions-store.js`:

1. Getter `canEdit`: computed from `useFiltersStore()` and `useSelectionStore()` — an item is selected and the level is `advanced`. No separate flag in state.
2. Getter `reason`: `Select an item first`, `Switch to advanced mode` or `Ready to edit`.
3. Action `tryEdit()`: returns `true` when editing is allowed; otherwise adds 1 to `deniedAttempts` and returns `false`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
