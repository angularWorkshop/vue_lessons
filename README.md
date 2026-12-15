# Pinia auth store

`src/App.vue` and `src/components/UserBadge.vue` read the same store from `src/stores/auth-store.js`. The store has only `state` so far, and the app doesn't install Pinia.

## Task

1. `src/main.js`: install Pinia with `createPinia()` before mounting.
2. Getters: `isLoggedIn` (a profile exists) and `displayName` (the profile name or `Guest`).
3. Actions: `loginAs(name)` stores `{ name }` with the trimmed name and ignores an empty name; `logout()` clears the profile.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
