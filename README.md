# Widget Bridge: Update and Cleanup

## Task

`src/App.vue` connects a third-party widget from `src/widget-sdk.js`. `createWidget(element, value)` draws `Widget: <value>` into the `.widget` block and returns an object with `update(value)` and `destroy()`. The screen already creates the widget after mounting, but the label input (`.label-input`) and the `Rename` button (`.rename`) change `label` without reaching the widget, and the widget is never destroyed.

1. Create the widget once, after mounting, with the starting label `alpha`.
2. Every new label goes to the same widget through `update`; nothing is called when the label stays the same.
3. Destroy the widget when the screen is removed. Each screen destroys only its own widget.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
