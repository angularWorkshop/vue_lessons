# Nested Routes and a Dashboard Layout

## Task

The app already has Vue Router installed in `src/main.js`, a top-level `<RouterView />` in `src/App.vue` and four pages: `DashboardLayout.vue` (title `Dashboard Layout`, a `.note` input, an empty `.tabs` menu), `OverviewPage.vue`, `SettingsPage.vue`, `NotFoundPage.vue`. `src/router.js` only redirects `/` to `/dashboard`.

1. In `src/router.js`, make `/dashboard` render `DashboardLayout` with `OverviewPage` inside it, and `/dashboard/settings` the same layout with `SettingsPage` inside it (child routes).
2. Any other address, including `/dashboard/nope`, shows `NotFoundPage` without the layout.
3. In `DashboardLayout.vue`, add two `RouterLink`s to `.tabs` (`Overview` → `/dashboard`, `Settings` → `/dashboard/settings`) and a place for the current child page. The layout and the text in `.note` stay on screen while switching pages.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
