# Operations queue: stable loading and search in the URL

`src/OperationsView.vue` shows the operations queue from `fetchOperations` in `src/operations-api.js`. `src/useOperations.js` holds the loading state.

## Task

1. `useOperations()` returns `{ state, load }` with `loading`, `error`, `items`; only the answer to the latest `load(query)` changes the state.
2. The screen shows `Loading...`, `Error: <message>` with `Retry`, `Nothing in queue`, or the list, one at a time.
3. The search lives in the `q` query parameter: opening `/?q=alerts` fills the field and loads that query; typing updates `q` with `router.replace` 300 ms after the last keystroke (trimmed, empty removes `q`).
4. Navigating to another `q` reloads the queue; nothing fires after the screen unmounts.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
