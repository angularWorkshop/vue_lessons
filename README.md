# Topic 1.1 - First Vue Screen

## Task

The Vue app is created in `src/main.js`, but nothing appears on the page, and `src/App.vue` shows `TODO` instead of real texts.

1. In `src/main.js`, make the app show up inside the `<div id="app">` from `index.html`.
2. In `src/App.vue`, replace every `TODO` with the matching field of `bootcampScreen` from `src/bootcamp-screen.js` using `{{ }}`:
   - `.eyebrow` shows the product label, `h1` shows the title;
   - `Добро пожаловать, <studentName>`, `Текущий трек: <currentTrack>`, `Следующий шаг: <nextLesson>`;
   - the only button shows `ctaLabel`.
3. Do not type the texts by hand: change a value in `src/bootcamp-screen.js` and the screen must change too.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
