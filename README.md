# Resize Observer Lifecycle

## Task

`src/App.vue` measures the width of the `.observer-screen` panel with a `ResizeObserver` and shows `Width: …` and `Status: …`. Right now the observer is created and started while the component is still being set up, before the panel exists, and it is never stopped.

1. Create the observer and start observing the panel in `onMounted`.
2. Each measurement shows the width rounded to a whole number and sets the status to `Observer active`. Before the first measurement the screen shows `Width: 0` and `Status: Observer idle`.
3. Disconnect the observer in `onUnmounted`. Every mounted panel has its own observer and frees only that one.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
