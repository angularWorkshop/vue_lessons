# Typed table: column config and safe row access

`src/App.vue` passes students and a column config to `src/DataTable.vue` and sorts the rows when a header is clicked.

## Task

1. In `src/types.ts` describe `Column`: `key` is a field of `Row` (`keyof Row`), `label`, optional `align` (`left` or `right`) and `format(row)` returning a string. No `any`.
2. In `src/DataTable.vue` type the props (`columns`, `rows`, optional `emptyText`, default `No rows`) and the `sort` event with a `Row` key.
3. A cell shows `format(row)` or the value under `key`; `align: 'right'` adds the `align-right` class to the header and the cells; with no rows the table shows `.empty` across all columns; a header click emits `sort`.

The type checks live in `tests/types/`: every `// @ts-expect-error` there marks a mistake that must not compile.

Everything runs in StackBlitz: the preview updates and the checks (types and tests) rerun every time you save a file.
