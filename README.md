# Interval and Listener Cleanup

## Task

`src/App.vue` starts a one-second interval (`Ticks: …`) and a `resize` listener on `window` (`Viewport: narrow` / `wide`, `wide` from 900 px) in `onMounted`. The cleanup in `onUnmounted` does not work: the interval is never cleared, and the listener it tries to remove is a different function from the one it added.

1. In `onUnmounted`, clear the interval that this component started.
2. Add and remove the very same `resize` handler, so the listener is really gone after unmount.
3. Every mounted copy owns its interval and listener and frees only its own.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
