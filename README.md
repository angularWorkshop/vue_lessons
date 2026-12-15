# Topic 2.1 - Reactive Product Card

## Task

The card in `src/App.vue` has buttons `−`, `+` and `Сменить наличие`. They change `quantity` and `productState.inStock`, but the screen keeps showing the first values.

1. Make `quantity` a `ref` and `productState` a `reactive` object, both filled from `productCardSeed` in `src/product-card-state.js`.
2. Fix the functions so they work with the reactive state.
3. After `+` the card shows `Количество: 3` and `Итог: 6120 ₽`; `−` never goes below 1; `Сменить наличие` switches `В наличии: да` / `В наличии: нет`.
4. If `productState.basePrice` changes, `Цена` and `Итог` update too.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
