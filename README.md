# A scenario test with network mocking

`src/App.vue` is a sign-in form and an order list. It talks to the server through `fetch` in `src/api.js` (`POST /api/login`, `GET /api/orders`). In the preview, `src/demo-server.js` answers instead of a real backend (`anna@example.com` / `secret`). The code works. Your job is the tests.

1. In `tests/unit/flow.test.js`, replace `fetch` with a mock and write at least 4 tests that go through the screen like a user, all green on the real code.
2. `tests/check/mutants.test.js` runs them against every broken copy in `tests/mutants/` (no error after a failed login, the status filter ignored, the password missing from the request). Each copy must make at least one of your tests fail. Do not edit `tests/check/` or `tests/mutants/`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
