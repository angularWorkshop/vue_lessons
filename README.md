# Cart Computed Totals

## Task

The cart in `src/App.vue` shows rows with `-` / `+`, a `Promo: on|off` toggle, `Subtotal`, `Discount`, `Total` and a `Checkout` button. The four derived values are plain constants, so nothing on the screen follows the cart.

1. `subtotal` is the sum of `price * quantity` over all items.
2. `discount` is `200` when the promo is on and `subtotal` is at least `1000`, otherwise `0`.
3. `total` is `subtotal - discount`.
4. `Checkout` is disabled while `total` is `0`.

Derive all four with `computed`, so they follow the buttons and any other change to `cart`.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
