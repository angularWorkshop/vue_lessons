# Typed remote resource: one type for loading, success and error

`src/App.vue` loads a profile from `src/api.ts`, keeps it as a `RemoteResource<Profile>` and passes it to `src/ProfileView.vue`.

## Task

1. In `src/remote-resource.ts` describe `RemoteResource<T>` as one of three objects: `{ status: 'loading' }`, `{ status: 'success', data: T }`, `{ status: 'error', error: string }`. Type `loading()`, `success(data)`, `failure(message)`, `load(loader)` and `dataOr(resource, fallback)` with it. No `any`.
2. `load()` never rejects: a failed loader becomes the error state with the error message. `dataOr()` returns data only for success.
3. In `src/ProfileView.vue` type the `resource` prop and the `retry` event and show one block per state: `.loading`, `.error` with `.retry`, `.profile`.

The type checks live in `tests/types/`: every `// @ts-expect-error` there marks a mistake that must not compile.

Everything runs in StackBlitz: the preview updates and the checks (types and tests) rerun every time you save a file.
