# Scoped Slots for Rows and Status Cells

`src/ReportTable.vue` draws a table from `columns` and `rows`, but every cell shows the raw value and an empty table shows nothing.

1. In `src/ReportTable.vue`, give every cell a slot named `cell-<column key>` with `row`, `value` and `index`, falling back to the raw value. Add an `.report-empty` row with an `empty` slot (fallback `No rows`) when there are no rows.
2. In `src/App.vue`, fill the slots: title with `.owner`, status as an uppercase `.status` badge with `status-<value>`, a `.retry` button for rows that are not ok, and `All checks pass` for an empty table.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
