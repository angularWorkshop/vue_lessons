# Catalog Search Composable

## Task

`src/App.vue` gets everything for the search screen from `useCatalogSearch(catalogItems)` in `src/useCatalogSearch.js`: `query`, `page`, `pageCount`, `visibleItems`, `setQuery`, `nextPage`, `previousPage`. The composable exists, but filtering and paging are stubs: the list never changes and there is always one page.

1. Filter `items` by title, ignoring case and spaces around the query. `query` keeps the text as typed.
2. Show two items per page. `pageCount` is at least `1`, even when nothing matches.
3. `setQuery` returns to page 1. `nextPage` stops on the last page, `previousPage` on the first.
4. Every call of `useCatalogSearch` has its own state.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
