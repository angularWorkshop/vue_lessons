# Stale response guard

`src/App.vue` runs a search on `Run`. Answers from `src/api.js` can arrive in any order, and right now an old answer can overwrite a newer one.

## Task

1. Only the answer to the latest search changes the results; older answers are ignored, whenever they arrive.
2. Show `Searching...` while the latest search is pending; an old answer must not hide it.
3. If the latest search fails, show `Error: <message>`; errors of older searches are ignored.
4. A new search clears the previous error.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
