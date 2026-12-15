# Debug a bug through a reproducible flow

`src/App.vue` is a task list built on `src/useTasks.js`. It looks fine after loading, but users report drift: the `N left` counter stops matching the tasks, the Active / Done list does not change after a toggle or an add, Remove under a filter deletes another task, Cancel does not bring back the old title, and a blank task gets added.

Reproduce each report in the preview, find the cause and fix it in `src/useTasks.js` and `src/App.vue`. The tests describe the expected behavior; do not change them.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
