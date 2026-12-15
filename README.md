# Topic 5.2 - Modal v-if and v-show

## Task

The modal in `src/App.vue` has a frame `.modal-frame` with a card `.modal-card`, an empty message `.modal-empty` and a reviewer note `.modal-note`. The toolbar buttons `Open`, `Close`, `Toggle content` already change `modal.isOpen` and `modal.hasContent`.

1. Hide and show the frame with `v-show` by `modal.isOpen`: the frame stays in the page, and the note typed in it survives closing and opening.
2. Show `.modal-card` with `v-if` when `modal.hasContent` is true, otherwise `.modal-empty` (`Nothing to review`) through `v-else`. Only one of them is in the page.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
