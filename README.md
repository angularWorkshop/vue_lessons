# Interactive Catalog Workspace

## Task

`src/App.vue` keeps the catalog in the reactive `screen` and already filters `screen.products` by `screen.query` (case and surrounding spaces do not matter). `CatalogHero` is done. Finish the rest of the screen:

1. `SearchBox` works with `v-model`: `modelValue` in the input, `update:modelValue` on every input. `App.vue` connects it to `screen.query`.
2. `ProductList` takes `products` and renders one `.card` per product: title in `h2`, level in `p`.
3. `EmptyState` emits `clear` when `.clear-search` (`Clear search`) is clicked; the parent then empties the query.
4. `App.vue` shows `EmptyState` when no product matches and `ProductList` with the filtered products otherwise, never both.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
