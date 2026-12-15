# Learning platform: the main user flow

Final project. The screens are ready: sign-in (`src/views/LoginView.vue`), the course list (`src/views/CoursesView.vue`), a course page with lessons (`src/views/CourseView.vue`) and the header with `Sign out` (`src/App.vue`). Pinia and the router are installed in `src/main.js`; `src/api.js` imitates the server (demo account `anna@example.com` / `vue-2026`). You build the stores and the route protection.

## Task

1. `src/stores/session.js`: `isSignedIn`; `login(email, password)` trims the email, sets `pending` while the request runs, keeps `user` or sets `error` to `Wrong email or password`; `logout()` clears the user and the progress.
2. `src/stores/progress.js`: `toggle(courseId, lessonId)`, `isDone(courseId, lessonId)`, `percent(course)` rounded to a whole number.
3. `src/stores/courses.js`: `load()` with `status` `idle` / `loading` / `ready` / `error`, one request for parallel calls; `byId(id)` returns the course or `null`.
4. `src/router.js`: `/courses` and `/courses/:id` only for a signed-in user, a guest goes to `/login?redirect=<address>`; a signed-in user on `/login` goes to `/courses`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
