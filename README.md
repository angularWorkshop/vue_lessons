# Topic 1.2 - Split the Workspace into SFCs

## Task

The whole workspace screen lives in `src/App.vue`: two blocks, `.hero-card` and `.checklist-card`, and all their styles. The files `src/components/WorkspaceHero.vue` and `src/components/WorkspaceChecklist.vue` are empty.

1. Move the `.hero-card` block with its markup, data and styles into `src/components/WorkspaceHero.vue`.
2. Move the `.checklist-card` block the same way into `src/components/WorkspaceChecklist.vue`.
3. In `src/App.vue`, keep `<main class="workspace-shell">` and render the two components inside it: the hero first, the checklist second.
4. Each component takes its texts from `src/workspace-overview.js` and has its own `<style scoped>`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
