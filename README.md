# Fix Derived State Drift

## Task

`src/App.vue` keeps a `summary` object next to the `cart` and updates it by hand in every button handler. Each handler forgets something: after `Add second item` the total is stale, after `Remove first item` the count and the label are stale, and a price change in the cart updates nothing.

1. Remove `summary`. Derive the item count, the total and the checkout label from `cart` with `computed`.
2. The label is `Checkout (1 item)` for one item and `Checkout (N items)` for any other number.
3. The handlers only change `cart`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
