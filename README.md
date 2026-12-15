# defineModel Profile Field

## Task

`src/App.vue` keeps `profile.name` and shows it in `.preview` (`Preview: …`). Its `Reset` button puts `Аня` back. `src/components/ProfileNameField.vue` gets the name as a prop and binds the input straight to that prop, so typing never reaches the parent and Vue warns about a read-only prop. Its `Clear` button does nothing yet.

1. In `ProfileNameField`, replace the prop with `defineModel()` and bind the input to the model.
2. `Clear` (`.clear`) empties the name in the parent.
3. `App.vue` connects the field to `profile.name` with `v-model`.
4. Typing, `Clear` and `Reset` keep the field and the preview in sync, with no `[Vue warn]` in the console.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
