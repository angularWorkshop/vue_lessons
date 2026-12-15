import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import CatalogView from '../../src/CatalogView.vue';
import { useCatalog } from '../../src/useCatalog.js';

const items = [
  { id: 1, title: 'Alpha' },
  { id: 2, title: 'Beta' },
  { id: 3, title: 'Gamma' },
  { id: 4, title: 'Delta' },
  { id: 5, title: 'Alpine' },
];

describe('useCatalog', () => {
  it('splits items into pages', () => {
    const catalog = useCatalog(items, 2);
    expect(catalog.totalPages.value).toBe(3);
    expect(catalog.pageItems.value.map((item) => item.title)).toEqual(['Alpha', 'Beta']);
    catalog.next();
    expect(catalog.pageItems.value.map((item) => item.title)).toEqual(['Gamma', 'Delta']);
  });

  it('finds items regardless of letter case and spaces', () => {
    const catalog = useCatalog(items, 2);
    catalog.setQuery('  alp ');
    expect(catalog.filtered.value.map((item) => item.title)).toEqual(['Alpha', 'Alpine']);
  });

  it('goes back to page 1 when the query changes', () => {
    const catalog = useCatalog(items, 2);
    catalog.next();
    catalog.next();
    catalog.setQuery('a');
    expect(catalog.page.value).toBe(1);
    expect(catalog.pageItems.value).toHaveLength(2);
  });

  it('does not go past the first or the last page', () => {
    const catalog = useCatalog(items, 2);
    catalog.prev();
    expect(catalog.page.value).toBe(1);
    catalog.next();
    catalog.next();
    catalog.next();
    expect(catalog.page.value).toBe(3);
  });
});

describe('CatalogView', () => {
  it('shows the first three courses and the page label', () => {
    const wrapper = mount(CatalogView);
    expect(wrapper.findAll('.course').map((li) => li.text())).toEqual(['Vue Basics', 'Vue Router', 'Pinia Stores']);
    expect(wrapper.get('.page-label').text()).toBe('Page 1 / 3');
  });

  it('disables Back on the first page and Next on the last page', async () => {
    const wrapper = mount(CatalogView);
    expect(wrapper.get('.prev').attributes('disabled')).toBeDefined();
    expect(wrapper.get('.next').attributes('disabled')).toBeUndefined();
    await wrapper.get('.next').trigger('click');
    await wrapper.get('.next').trigger('click');
    expect(wrapper.get('.page-label').text()).toBe('Page 3 / 3');
    expect(wrapper.get('.next').attributes('disabled')).toBeDefined();
    expect(wrapper.get('.prev').attributes('disabled')).toBeUndefined();
  });

  it('searches from the input and shows the empty state', async () => {
    const wrapper = mount(CatalogView);
    await wrapper.get('.next').trigger('click');
    await wrapper.get('.search').setValue('vue');
    expect(wrapper.get('.page-label').text()).toBe('Page 1 / 2');
    expect(wrapper.findAll('.course')).toHaveLength(3);
    await wrapper.get('.search').setValue('rust');
    expect(wrapper.get('.empty').text()).toBe('No courses found');
  });
});
