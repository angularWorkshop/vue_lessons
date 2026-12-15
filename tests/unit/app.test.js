import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { catalogItems } from '../../src/catalog-items.js';
import { useCatalogSearch } from '../../src/useCatalogSearch.js';

const titles = search => search.visibleItems.value.map(item => item.title);

describe('catalog search composable', () => {
  it('starts on page 1 of 3 with two items', () => {
    const search = useCatalogSearch(catalogItems);
    expect(search.page.value).toBe(1);
    expect(search.pageCount.value).toBe(3);
    expect(titles(search)).toEqual(['Vue Intro', 'Router Lab']);
  });

  it('moves forward page by page and stops on the last page', () => {
    const search = useCatalogSearch(catalogItems);
    search.nextPage();
    expect(titles(search)).toEqual(['Pinia Board', 'Testing Clinic']);
    search.nextPage();
    expect(titles(search)).toEqual(['SSR Safety']);
    search.nextPage();
    expect(search.page.value).toBe(3);
  });

  it('does not go before the first page', () => {
    const search = useCatalogSearch(catalogItems);
    search.previousPage();
    expect(search.page.value).toBe(1);
    search.nextPage();
    search.previousPage();
    expect(titles(search)).toEqual(['Vue Intro', 'Router Lab']);
  });

  it('filters by title ignoring case and surrounding spaces', () => {
    const search = useCatalogSearch(catalogItems);
    search.setQuery('  PINIA ');
    expect(search.query.value).toBe('  PINIA ');
    expect(titles(search)).toEqual(['Pinia Board']);
    expect(search.pageCount.value).toBe(1);
  });

  it('returns to page 1 when the query changes', () => {
    const search = useCatalogSearch(catalogItems);
    search.nextPage();
    search.nextPage();
    search.setQuery('i');
    expect(search.page.value).toBe(1);
    expect(search.pageCount.value).toBe(2);
    expect(titles(search)).toEqual(['Vue Intro', 'Pinia Board']);
  });

  it('keeps one empty page when nothing matches', () => {
    const search = useCatalogSearch(catalogItems);
    search.setQuery('nuxt');
    expect(titles(search)).toEqual([]);
    expect(search.pageCount.value).toBe(1);
  });

  it('gives every call its own state', () => {
    const first = useCatalogSearch(catalogItems);
    const second = useCatalogSearch(catalogItems);
    first.setQuery('router');
    first.nextPage();
    second.nextPage();
    expect(titles(first)).toEqual(['Router Lab']);
    expect(second.page.value).toBe(2);
    expect(titles(second)).toEqual(['Pinia Board', 'Testing Clinic']);
  });

  it('drives the screen: page label, list and buttons', async () => {
    const wrapper = mount(App);
    expect(wrapper.text()).toContain('Page 1 / 3');
    await wrapper.findAll('button')[1].trigger('click');
    expect(wrapper.text()).toContain('Page 2 / 3');
    expect(wrapper.findAll('li').map(li => li.text())).toEqual(['Pinia Board', 'Testing Clinic']);
    await wrapper.get('input').setValue('pinia');
    expect(wrapper.text()).toContain('Page 1 / 1');
    expect(wrapper.findAll('li').map(li => li.text())).toEqual(['Pinia Board']);
  });
});
