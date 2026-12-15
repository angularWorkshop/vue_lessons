# Lazy routes and async panels

A small shop admin: Home, Reports and Settings pages behind Vue Router, and a heavy chart panel on Reports. Right now every page and the chart are in the startup bundle.

## Task

1. `src/router.js`: keep `HomePage` imported directly; `ReportsPage`, `SettingsPage` and `NotFoundPage` load only when their route is opened.
2. `src/pages/ReportsPage.vue`: the chart is hidden at first; the `.toggle-chart` button (`Show chart` / `Hide chart`) shows and hides it. The `ChartPanel` code loads on the first click, `PanelLoading` (`Loading chart...`) shows right away while it loads, `PanelError` (`Chart failed to load`) shows if the load fails. Showing the chart again does not load it again.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
