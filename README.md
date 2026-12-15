# Catalog Screen Components

## Task

`src/App.vue` reads `catalogWorkspaceSeed` from `src/catalog-workspace-seed.js` and already places three child components: `CatalogHero`, `FilterSummary` and `ProductList`. The children still show `TODO` placeholders and receive nothing from the parent.

1. `CatalogHero` declares the props `eyebrow`, `title` and `subtitle` and shows them in its two `p` and the `h1`.
2. `FilterSummary` declares `summary` and shows it inside `.summary`.
3. `ProductList` declares `products` and renders one `.card` per product with the title in `h2` and the price in `p`.
4. `App.vue` passes these values from the seed. The children do not import the seed themselves.

Everything runs in StackBlitz: the preview updates and the tests rerun every time you save a file.
