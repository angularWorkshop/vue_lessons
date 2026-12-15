# Topic 1.2 - Student Profile as an SFC

## Task

`src/App.vue` has only the markup and the styles: there is no script block, the texts are `TODO`, and the styles are global.

1. Add a `<script setup>` block to `src/App.vue` that brings in `studentProfile` from `src/student-profile.js`.
2. Replace every `TODO` with the matching field through `{{ }}`: `h1` shows the name, `.profile-card__role` shows the role, then `Текущий трек: …`, `Главная цель: …`, `Фокус навыков: …` and the only button with `ctaLabel`.
3. Leave `.profile-card__eyebrow` with `EduTec Vue Student`.
4. Make the styles apply to this component only.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
