# Vitest for filters and pagination

`src/useCatalog.js` filters and pages a course list, `src/CatalogView.vue` shows it with a search field and Back / Next buttons. The code works. Your job is the tests.

1. Write tests in `tests/unit/catalog.test.js`: at least 4, for the composable and for the component, all green on the real code.
2. `tests/check/mutants.test.js` runs your tests against every broken copy in `tests/mutants/` (search that cares about letter case, page that is not reset after a new search, Back / Next that are never disabled). Each broken copy must make at least one of your tests fail. Do not edit `tests/check/` or `tests/mutants/`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
