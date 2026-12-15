# Topic 5.4 - Reorder List Identity

## Task

The priority board in `src/App.vue` renders `board.tasks` as `li.task` rows: a `.position` number, a `.title`, a `.note` input and `Up` / `Down` buttons. `moveLastToFirst`, `moveUp(id)` and `moveDown(id)` are ready, but no button calls them, and the rows are keyed by index, so a typed note stays in place when the tasks move.

1. Key the rows by `task.id`: a note typed in a row travels with its task after any reorder.
2. `.move-last` (`Move last to first`) calls `moveLastToFirst`; `.up` and `.down` call `moveUp` and `moveDown` with the row's `task.id`.
3. `.up` is disabled in the first row, `.down` is disabled in the last row, and this follows the current order.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
