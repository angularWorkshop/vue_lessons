# Search Focus with nextTick

## Task

`src/App.vue` has two places where the cursor should jump into a field that has just appeared. The `Open search` button (`.open`) shows the search input (`.search`), and `Add tag` (`.add-tag`) adds a new tag input (`.tag`) to the list. Right now the fields appear, but the cursor stays where it was.

1. After `Open search`, the search input is focused.
2. `Escape` in the search input hides it and gives the focus back to `Open search`. Opening it again focuses the input again.
3. `Add tag` adds an empty tag input at the end of the list and focuses it. The existing tags keep their values.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
