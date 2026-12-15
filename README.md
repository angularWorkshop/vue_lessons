# Topic 2.1 - Profile Form State

## Task

The profile screen in `src/App.vue` keeps its values in six separate variables. The buttons `Сменить согласие` and `Продолжить регистрацию` change them, but the screen does not follow.

1. Collect the values from `profileFormSeed` (`src/profile-form-seed.js`) into one `reactive` object `profileForm` with four groups: `fields` (`name`, `email`, `track`), `agreement` (`accepted`), `meta` (`status`), `ui` (`submitLabel`).
2. Make `toggleAgreement`, `submit` and the template work with `profileForm`.
3. `Сменить согласие` switches `Согласие: подтверждено` / `Согласие: не подтверждено`. `Продолжить регистрацию` sets `Статус: submitted`, but only while the agreement is given.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
