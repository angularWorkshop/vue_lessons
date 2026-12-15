# A data card with slots

`src/DataCard.vue` is a card used three times in `src/App.vue`: a catalog with its own header and buttons, drafts with a custom empty state, and an archive on the defaults. Right now every difference is one more prop.

## Task

1. In `src/DataCard.vue` keep the props `title` and `empty` and replace the rest with slots: `header` (default: `.card-title` with the title), the default slot in `.card-body`, `empty` in `.card-empty` (default: `Nothing here yet`), `actions` in `.card-actions`.
2. The footer `.card-actions` appears only when the parent passes the `actions` slot.
3. In `src/App.vue` pass the catalog header with the `.badge`, the course list and the `Refresh` / `Add` buttons, the drafts list and the empty state with `Create draft` through slots.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
