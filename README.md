# Topic 5.3 - Comments List Keys

## Task

The comments board in `src/App.vue` has a `board` state, a filter button `.filter-toggle`, a ready `visibleComments()` function and a ready `removeComment(id)` function. The list shows only the first comment, and `Комментариев нет` is always on the screen.

1. Render one `li.comment` row for every comment from `visibleComments()` with `v-for`, keyed by `comment.id`. Each row shows `author — text` in `.comment-text`.
2. The `.remove` button (`Удалить`) in a row removes that comment.
3. When no comments are visible, the list is not in the page and only `.empty` (`Комментариев нет`) is shown.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
