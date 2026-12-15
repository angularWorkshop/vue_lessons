# Learning platform: hardening pass

The learning platform from the previous lesson works: sign-in, course list, course page, progress, sign-out. Before release it needs three things: a lighter start, a log the support team can read, and errors that don't disappear silently. `src/main.js` already calls `installMonitoring(app, router)`, and `src/App.vue` shows `.app-error` from `useAppError()`.

## Task

1. `src/router.js`: `LoginView` stays in the startup bundle; `CoursesView` and `CourseView` load when their route is opened.
2. `src/logger.js`: `logger.info/warn/error(message, details)` keep `{ level, message, details }` entries (at most the last 50) and write `[platform] <message>` to the console method of the same level; values under keys with `token`, `secret`, `password` or `authorization` (any case, nested too) become `[hidden]`; `getLogEntries()` returns a copy, `clearLog()` empties the log.
3. `src/monitoring.js`: `installMonitoring(app, router)` logs component errors (`Component error` with `component`, `info`, `message`) and failed navigations (`Navigation failed` with `to`, `message`) and sets the matching text in `useAppError()`.
4. `src/stores/session.js`: a successful sign-in logs `Signed in` with the email, a failed one logs a `Sign-in failed` warning with the trimmed email and the reason, never the password.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
