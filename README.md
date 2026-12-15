# Fetch screen states

`src/App.vue` loads lessons from `src/api.js` when it mounts. Right now the screen stays blank while the request is pending, after a failure and for an empty list.

## Task

1. Show `Loading...` from the first render until the request settles.
2. After a failure show `Error: <message>` and a `Retry` button that loads the list again.
3. For an empty list show `Nothing found`; otherwise render the lessons as `<li>` items.
4. Only one state is visible at a time.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
