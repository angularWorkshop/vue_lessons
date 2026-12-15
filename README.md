# Directory Shared Composable

## Task

`src/App.vue` shows two directories, courses and mentors, each with its own search input. Both should run on `useDirectoryFilter` from `src/useDirectoryFilter.js`. Right now the screen calls it once and uses the same result for both lists, the query lives outside the function, and the filter is a stub.

1. `useDirectoryFilter(items)` keeps its own `query` for every call and returns `query`, `visibleItems` and `updateQuery`.
2. `visibleItems` keeps the items whose title contains the query, ignoring case and spaces around it; an empty query shows everything.
3. `App.vue` calls the composable once for `courseItems` and once for `mentorItems`. Typing in one input never changes the other list or input.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
