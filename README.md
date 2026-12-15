# Typed route + store flow: params, Pinia and an editing screen

`/users` lists the users from the Pinia store in `src/stores/users.ts`. `/users/:id` opens `src/views/UserEditor.vue`, which edits the user from the address.

## Task

1. `src/route-types.ts`: `parseUserId(value)` takes a route param (`string`, `string[]` or `undefined`) and returns a positive whole number or `null`.
2. `src/stores/users.ts`: describe `Role` (`viewer`, `editor`, `admin`) and `User`; type the getter `byId(id)` (returns `User | undefined`) and the actions `rename(id, name)` (trimmed name, `false` for an empty name or an unknown id) and `setRole(id, role)`.
3. `src/views/UserEditor.vue`: `Invalid user id` for a wrong id, `User N not found` for a missing user, otherwise the form; the draft follows the address; an empty name shows `Name is required`; Save goes back to `/users`.

The type checks live in `tests/types/`: every `// @ts-expect-error` there marks a mistake that must not compile.

Everything runs in StackBlitz: the preview updates and the checks (types and tests) rerun every time you save a file.
