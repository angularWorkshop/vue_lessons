# Tabs with KeepAlive

`src/App.vue` switches three panels from `src/panels/` with `v-if`. Every switch destroys the panel, so the notes draft and the checklist ticks are lost.

1. In `src/App.vue`, render the active panel with `<component :is>` inside `<KeepAlive>`. Keep `NotesPanel` and `ChecklistPanel` alive; `SummaryPanel` opens fresh every time.
2. In `src/panels/NotesPanel.vue`, count every time the panel is shown (`Visits: 1`, `Visits: 2`, …), including the first time.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
