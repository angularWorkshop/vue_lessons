# Product Editor Modal

## Task

`src/App.vue` lists the products from `src/editable-products.js` as `.card` items with an `Edit` button and opens `src/components/EditorModal.vue` for the chosen product. The modal binds its inputs straight to the `product` prop, so every keystroke already changes the list, and `Close` cannot undo it.

1. The modal keeps a local draft of `title` and `price`, filled from the prop when it opens. The inputs edit the draft only.
2. `Save` emits `save` with a new object: the product's fields plus the draft `title` and the draft `price` as a number. The prop is never changed.
3. `Close` emits `close` and nothing else.
4. `App.vue` renders the modal only while a product is being edited, so every opening starts a fresh draft.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
