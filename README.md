# Presentational Offer Card

## Task

`src/App.vue` passes the whole `offer` object into `src/components/OfferCard.vue`, and the card imports `formatOfferView` from `src/offer-policy.js` to work out its badge, price and tone. Move that work to the parent so the card only displays what it receives.

1. `OfferCard` declares four string props: `title`, `badgeText`, `priceText`, `tone`, and does not import `offer-policy.js`.
2. The card shows `badgeText` in the first `p`, `title` in `h2`, `priceText` in the second `p`, and puts `tone` into `data-tone` on `.offer-card`.
3. `App.vue` calls `formatOfferView(offer)` and passes the four values to the card (`badge-text`, `price-text` in the template).

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
