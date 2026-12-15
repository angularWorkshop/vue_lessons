# Typed profile form: a reusable editing model without any

`src/App.vue` is a profile form built on the `useForm` composable from `src/useForm.ts` with the model and validator from `src/profile.ts`.

## Task

1. In `src/profile.ts` describe `ProfileForm` (`name`, `email`, `age` as a number, `newsletter` as a boolean) and write `validateProfile`: `Name is required`, `Email looks wrong`, `Age must be from 13 to 120`.
2. In `src/useForm.ts` describe `FieldErrors<T>` and `Validator<T>` and make `useForm<T>(initial, validate)` generic: `values`, `errors`, `dirty`, `setField(key, value)`, `submit(onValid)`, `reset()`. No `any`.
3. `submit` validates a copy of the values, stores the errors and calls `onValid` only when there are none; `reset` brings back the initial values and clears the errors; `dirty` is `true` while any value differs from the initial one.

The type checks live in `tests/types/`: every `// @ts-expect-error` there marks a mistake that must not compile.

Everything runs in StackBlitz: the preview updates and the checks (types and tests) rerun every time you save a file.
