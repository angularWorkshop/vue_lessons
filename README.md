# Tests for emits, slots and fallbacks

`src/ItemCard.vue` shows an item with a default slot (fallback: the title), an `actions` slot (fallback: a `Remove` button) and emits `remove` with the item id. With `confirm`, it asks `Sure?` first. The code works. Your job is the tests.

1. Write at least 4 tests in `tests/unit/item-card.test.js`, all green on the real code.
2. `tests/check/mutants.test.js` runs them against every broken copy in `tests/mutants/` (wrong event payload, no title fallback, confirmation skipped). Each copy must make at least one of your tests fail. Do not edit `tests/check/` or `tests/mutants/`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
