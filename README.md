# Auth Guard and Return After Login

## Task

The app has a public home page (`/`), a login page (`/login`, `.login` button) and two admin pages: `/admin` (`Admin Area`, `.logout` button) and `/admin/reports` (`.period` line `Period: <period>` from the query). `src/auth.js` keeps `authState.isLoggedIn`. Right now the admin pages are open to everyone, and after login the user always lands on `/`.

1. In `src/router.js`, mark both admin routes with `meta: { requiresAuth: true }` and add a `beforeEach` guard: a guest going to such a page is sent to `/login?redirect=<full target address>`. Public pages and `/login` itself are never redirected.
2. In `src/LoginView.vue`, after login replace the address with the `redirect` target. A target that is not a page of this app (does not start with a single `/`) or points to `/login` leads to `/`.
3. A logged-in user opens admin pages directly; after logout they are protected again.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
