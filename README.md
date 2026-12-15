# Feature architecture and unnecessary re-renders

A small shop: a product catalog with search and a cart summary. The cart is already a feature in `src/features/cart/`. The catalog still lives inside `App.vue`, so every keystroke in the search re-renders the whole screen.

## Task

1. `src/features/catalog/useCatalog.js`: `useCatalog()` returns `query`, `visible` (filtered by title, case and outer spaces ignored) and `isEmpty`; every call has its own query.
2. `src/features/catalog/CatalogView.vue`: the `.search` field, `.product` rows with `.title`, `.price` and an `.add` button (`Add to cart`), `Nothing found` in `.empty`.
3. `src/features/catalog/index.js`: exports only `useCatalog` and `CatalogView`.
4. `src/App.vue`: only the layout with `CartSummary` and `CatalogView`, imported through the feature `index.js` files. Typing in the search re-renders only the catalog; adding to the cart re-renders only the summary.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
