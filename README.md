# Typed modal: props, emits and the confirm result without any

`src/ConfirmModal.vue` asks to confirm an action: a title, an optional reason, `Confirm` and `Cancel`. `src/App.vue` shows what the modal answered. `src/types.ts` describes the result.

## Task

In `src/ConfirmModal.vue`:

1. Props through `defineProps<...>()`: `title: string`, optional `confirmLabel` (default `Confirm`) and `requireReason` (default `false`).
2. Events through `defineEmits<...>()`: `confirm` with a `ConfirmResult`, `cancel` without a payload.
3. `confirm` sends `{ accepted: true, reason }` with the reason trimmed; with `requireReason` the button stays disabled until a reason is typed.

The type checks live in `tests/types/`: every `// @ts-expect-error` there marks a mistake that must not compile.

Everything runs in StackBlitz: the preview updates and the checks (types and tests) rerun every time you save a file.
