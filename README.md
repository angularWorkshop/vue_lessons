# Watch Filters Autosave

## Task

`src/App.vue` keeps the catalog filters (`query`, `level`) in the reactive `filters` object bound to the `Query` input and the `Level` select. Nothing outside Vue knows about them yet.

1. Save `filters` into `localStorage` under the `catalog-filters` key as JSON `{ "query": …, "level": … }` right after the screen appears and after every change of either filter.
2. Set `document.title` to `Catalog: <query>` right after the screen appears and whenever the query changes; for an empty query the title is `Catalog`. Changing only the level does not touch the title.
3. Use `watch` for both, so changes made outside the form are saved too.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
