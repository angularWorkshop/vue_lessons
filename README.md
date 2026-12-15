# Operations workspace: routes, queue and editor

A small operations workspace. `src/operations.js` holds the data, `src/WorkspaceLayout.vue` is the frame with `<RouterView />`. You build the routes, the queue and the editor.

## Task

1. `src/router.js`: the queue at `/` and the editor at `/editor/:id`, both inside the layout; any unknown address redirects to `/`.
2. `src/QueueView.vue`: every operation as `li.queue-item` with its title, status and an `Open editor` button; filter links `All`, `Open`, `Done` set `?status=`; `Shown: N` counts the visible items.
3. `src/EditorView.vue`: `Editor <id>`, an input with a copy of the title, `Save` (disabled for an empty title, saves the trimmed title and goes back to `/`) and `Cancel` (goes back without changes). An unknown id shows `Operation not found` and a link back.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
