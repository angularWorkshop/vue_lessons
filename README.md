# From Flat Routes to a Parent with Children

## Task

The reports section works on flat routes: `/reports` and `/reports/summary` show `SummaryPage.vue`, `/reports/detail` shows `DetailPage.vue`, and each page draws its own `ReportsHeader` (title `Reports`, a `.period` select, `.tabs` links). Moving between reports recreates the header, so the chosen period resets.

1. Make `/reports` a parent route with `ReportsLayout.vue`: the summary at `/reports`, the detail at `/reports/detail` as child routes.
2. Put `ReportsHeader` and the place for the current report into `ReportsLayout.vue`; remove the header from the pages.
3. The old address `/reports/summary` redirects to `/reports`. The `Summary` link in the header points to `/reports`.
4. Unknown addresses such as `/reports/nope` still show `Page not found`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
