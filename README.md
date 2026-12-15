# Optimistic status update with Pinia

`src/App.vue` lists two posts with their status and a `Publish` / `Unpublish` button. `src/status-api.js` imitates a server that answers after a delay and can reject a change.

## Task

In `src/stores/status-store.js`:

1. Getter `publishedCount` for the `Published: N` line.
2. Action `setStatus(id, status)`: show the new status right away, add the id to `pending` while the server answers, keep the status on success.
3. On failure put the previous status back and set `error` to `Could not save "<title>": <message>`. The next save clears `error`.
4. While a post is in `pending`, repeated calls for it send nothing.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
