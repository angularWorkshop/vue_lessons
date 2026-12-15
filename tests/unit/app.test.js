import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import * as catalog from '../../src/features/catalog/index.js';
import { resetCart, useCart } from '../../src/features/cart/index.js';

function trackUpdates() {
  const counts = {};
  const mixin = {
    updated() {
      const name = this.$options.__name ?? this.$options.name;
      counts[name] = (counts[name] ?? 0) + 1;
    },
  };
  return { counts, mixin };
}

function titles(wrapper) {
  return wrapper.findAll('.product .title').map((item) => item.text());
}

describe('catalog feature', () => {
  beforeEach(() => {
    resetCart();
  });

  it('exports only the composable and the view from the catalog feature', () => {
    expect(Object.keys(catalog).sort()).toEqual(['CatalogView', 'useCatalog']);
  });

  it('useCatalog returns every product for an empty query', () => {
    const { visible, isEmpty } = catalog.useCatalog();
    expect(visible.value.map((product) => product.title)).toEqual([
      'Vue mug',
      'Router stickers',
      'Pinia hoodie',
      'Vite cap',
      'Vue notebook',
    ]);
    expect(isEmpty.value).toBe(false);
  });

  it('useCatalog filters by title ignoring case and spaces', () => {
    const { query, visible } = catalog.useCatalog();
    query.value = '  VUE ';
    expect(visible.value.map((product) => product.title)).toEqual(['Vue mug', 'Vue notebook']);
  });

  it('useCatalog reports an empty result', () => {
    const { query, visible, isEmpty } = catalog.useCatalog();
    query.value = 'laptop';
    expect(visible.value).toEqual([]);
    expect(isEmpty.value).toBe(true);
  });

  it('gives every useCatalog call its own query', () => {
    const first = catalog.useCatalog();
    const second = catalog.useCatalog();
    first.query.value = 'mug';
    expect(first.visible.value).toHaveLength(1);
    expect(second.query.value).toBe('');
    expect(second.visible.value).toHaveLength(5);
  });

  it('renders CatalogView on its own with titles and prices', () => {
    const wrapper = mount(catalog.CatalogView);
    expect(titles(wrapper)).toHaveLength(5);
    expect(wrapper.findAll('.product')[0].get('.price').text()).toBe('$12');
    expect(wrapper.findAll('.product')[2].get('.price').text()).toBe('$45');
  });

  it('shows Nothing found in CatalogView and brings the list back when the search is cleared', async () => {
    const wrapper = mount(catalog.CatalogView);
    await wrapper.get('input.search').setValue('laptop');
    expect(wrapper.get('.empty').text()).toBe('Nothing found');
    expect(wrapper.findAll('.product')).toHaveLength(0);
    await wrapper.get('input.search').setValue('');
    expect(wrapper.find('.empty').exists()).toBe(false);
    expect(titles(wrapper)).toHaveLength(5);
  });

  it('adds a product from the catalog to the cart summary of the app', async () => {
    const wrapper = mount(App);
    expect(wrapper.get('.cart-summary').text()).toBe('Cart: 0 · $0');
    await wrapper.findAll('.product')[1].get('button.add').trigger('click');
    await wrapper.findAll('.product')[3].get('button.add').trigger('click');
    expect(wrapper.get('.cart-summary').text()).toBe('Cart: 2 · $25');
    expect(useCart().count.value).toBe(2);
  });

  it('re-renders only the catalog while the user types in the search', async () => {
    const { counts, mixin } = trackUpdates();
    const wrapper = mount(App, { global: { mixins: [mixin] } });
    const search = wrapper.get('input.search');
    await search.setValue('v');
    await search.setValue('vu');
    await search.setValue('vue');
    expect(titles(wrapper)).toEqual(['Vue mug', 'Vue notebook']);
    expect(counts.CatalogView ?? 0).toBeGreaterThan(0);
    expect(counts.App ?? 0).toBe(0);
    expect(counts.CartSummary ?? 0).toBe(0);
  });

  it('re-renders the cart summary but not the whole app after adding to the cart', async () => {
    const { counts, mixin } = trackUpdates();
    const wrapper = mount(App, { global: { mixins: [mixin] } });
    await wrapper.findAll('.product')[0].get('button.add').trigger('click');
    expect(wrapper.get('.cart-summary').text()).toBe('Cart: 1 · $12');
    expect(counts.CartSummary ?? 0).toBeGreaterThan(0);
    expect(counts.App ?? 0).toBe(0);
  });

  it('imports features in App.vue only through their index files', () => {
    const source = readFileSync('src/App.vue', 'utf8');
    const featureImports = [...source.matchAll(/from '\.\/features\/([^']+)'/g)].map((match) => match[1]);
    expect(featureImports).toContain('catalog/index.js');
    expect(featureImports.every((path) => /^[a-z]+\/index\.js$/.test(path))).toBe(true);
  });
});
