# Fix store dependencies: the cycle and the hidden mutation

`src/stores/auth-store.js` keeps the role (`viewer`, `editor`, `admin`). `src/stores/permissions-store.js` decides what the role may do. `src/App.vue` shows `role / summary` with the `Promote` and `Reset` buttons.

The two stores import each other, the auth store writes into the permissions store, and the screen changes the role behind the store's back.

## Task

1. Dependencies go one way: the permissions store reads the auth store, the auth store does not import the permissions store.
2. `canEdit` and `summary` are getters of the permissions store computed from the role (`editor` and `admin` can edit). No copy in state.
3. `Promote` and `Reset` call the auth store actions `promote()` and `reset()`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
