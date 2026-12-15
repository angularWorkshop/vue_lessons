# Topic 4.3 - Registration Form v-model

## Task

The registration form in `src/App.vue` has a `form` state, three inputs and a summary under them, but the inputs are not connected to the state and `submitForm` is empty.

1. Bind the name and email inputs to `form.fields.name` and `form.fields.email` with `v-model`, trimming spaces around the value.
2. Bind the agreement checkbox to `form.agreementAccepted`: the summary shows `Согласие: да` or `Согласие: нет`.
3. On submit: if the name or email is empty, `Статус: invalid` and `Заполни имя и email`; if the agreement is not checked, `Статус: invalid` and `Нужно согласие с условиями`; otherwise `Статус: submitted` and `Регистрация сохранена`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
