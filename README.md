# Click Outside Directive

## Task

`src/App.vue` shows two menus, `Filters` and `Sort`. Each sits in a `.menu` block (`.menu.filters`, `.menu.sort`) with a `.toggle` button and a `.dropdown` that appears when the menu is open. The template already puts `v-click-outside` on both `.menu` blocks with a close function, but the `vClickOutside` directive object is empty, so a menu closes only from its own button.

1. When the element appears, listen for clicks on `document`; when it is removed, stop listening with the same handler.
2. A click outside the element calls the function passed to the directive.
3. A click inside the element, including nested elements, does nothing.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
