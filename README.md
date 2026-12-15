# Form Group with provide/inject

## Task

`src/App.vue` renders `FormGroup` (`src/components/FormGroup.vue`). The group keeps the form `values` (`name`, `email`), an `update(field, value)` function and a `Reset` button, and renders two `FormField` components and a `FormPreview`. The children are not connected to the group: typing does nothing and the preview never changes.

1. `FormGroup` provides `{ values, update }` under the `'form-group'` key.
2. `FormField` (props `field`, `label`) injects the group, shows `values[field]` in its input and calls `update(field, text)` on input.
3. `FormPreview` injects the group and shows `Preview: <name or Guest> / <email or missing@example.com>`. Outside any group it uses empty values as the default, without warnings.
4. Two groups on one page do not share values.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
