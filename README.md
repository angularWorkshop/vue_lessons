# Loading states in a composable

`src/useRemoteList.js` exports `useRemoteList(loader)`. `src/App.vue` already uses it with `fetchLessons` from `src/api.js`, but the list is never requested and the screen shows no states.

## Task

1. `useRemoteList(loader)` returns `{ state, load }`; `state` has `isLoading`, `error` and `items`.
2. The request starts when the component mounts; `isLoading` is `true` from the start until the loader settles.
3. On failure `state.error` holds the error message and `state.items` is empty; a new `load()` clears the old error.
4. `src/App.vue` shows `Loading...`, `Error: <message>` with a `Retry` button, `Nothing found`, or the list, one at a time.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
