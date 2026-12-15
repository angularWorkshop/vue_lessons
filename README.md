# Viewport Directive with Cleanup

## Task

`src/App.vue` shows four tall cards (`article` with `data-id` from `card-1` to `card-4`) and a status line `Active: <id>` (`Active: none` at the start). The card with that id gets the `active` class. The template already puts `v-viewport` on every card with a function that marks it active, but the `vViewport` directive object is empty.

1. Give every element with the directive its own `IntersectionObserver` that watches only that element.
2. When the element enters the viewport (`isIntersecting` is `true`), call the function passed to the directive. Reports without an intersection change nothing.
3. Disconnect the observer when the element is removed.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
