# Fix a Self-Updating Watch

## Task

`src/App.vue` has a `Query` input bound to `query`. A `watch` on `query` writes the trimmed text back into `query`, sets `syncStatus` and `document.title`. Because the watcher rewrites its own source, the input loses spaces while you type, and every keystroke reruns the side effect.

1. Keep `query` exactly as typed. Derive the trimmed text and the status (`ready` / `idle`) with `computed`.
2. Show `Normalized: <trimmed>` and `Status: <status>`.
3. Keep one `watch` for `document.title`: `Search: <trimmed>`, or `Search` when the trimmed text is empty. It runs right away and only when the trimmed text changes.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
