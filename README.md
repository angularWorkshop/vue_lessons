# A generic collection composable: items, status and error

`src/App.vue` loads two collections with the same composable: courses and authors from `src/api.ts`.

## Task

In `src/useCollection.ts`:

1. Make `useCollection<T extends { id: string }>(loader)` generic: `items` keeps the type of the loaded items. No `any`.
2. `status` is one of `idle`, `loading`, `success`, `error` (type `CollectionStatus`); `error` is a string or `null`.
3. `load()` sets `loading`, clears the old error, then `success` with the items or `error` with the error message.
4. `findById(id)` returns the item or `undefined`; `remove(id)` removes it; `count` follows the items.

The type checks live in `tests/types/`: every `// @ts-expect-error` there marks a mistake that must not compile.

Everything runs in StackBlitz: the preview updates and the checks (types and tests) rerun every time you save a file.
