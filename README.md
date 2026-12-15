# Teleport and Suspense for a report modal

`src/App.vue` opens a report modal inside the toolbar card, so the card clips it. `src/ReportPanel.vue` shows an empty panel until the report arrives, and a failed request shows nothing at all.

1. In `src/App.vue`, render the modal into `body` with `<Teleport>`. Wrap the panel in `<Suspense>` with the fallback `.loading` (`Loading report…`), and show `.error` (`Could not load the report`) when loading fails. Opening the modal again starts a fresh load.
2. In `src/ReportPanel.vue`, wait for `fetchReport` before the panel renders, so it never shows up empty.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
