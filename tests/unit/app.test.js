import { beforeEach, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const saved = () => JSON.parse(localStorage.getItem('catalog-filters'));

describe('watch filters autosave', () => {
  beforeEach(() => {
    localStorage.clear();
    document.title = 'Initial';
  });

  it('writes the initial filters into localStorage and document title', () => {
    mount(App);
    expect(localStorage.getItem('catalog-filters')).toBe(JSON.stringify({ query: 'Vue', level: 'all' }));
    expect(document.title).toBe('Catalog: Vue');
  });

  it('keeps storage and document title in sync after field changes', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('Router');
    await wrapper.get('select').setValue('advanced');
    expect(localStorage.getItem('catalog-filters')).toBe(JSON.stringify({ query: 'Router', level: 'advanced' }));
    expect(document.title).toBe('Catalog: Router');
  });

  it('saves a level change without touching the title', async () => {
    const wrapper = mount(App);
    document.title = 'Changed elsewhere';
    await wrapper.get('select').setValue('beginner');
    expect(saved()).toEqual({ query: 'Vue', level: 'beginner' });
    expect(document.title).toBe('Changed elsewhere');
  });

  it('shows plain Catalog in the title for an empty query', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('');
    expect(document.title).toBe('Catalog');
    expect(saved()).toEqual({ query: '', level: 'all' });
  });

  it('overwrites the same key on every edit', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('Router');
    await wrapper.get('input').setValue('Pinia');
    expect(saved()).toEqual({ query: 'Pinia', level: 'all' });
    expect(localStorage.length).toBe(1);
  });

  it('reacts to filter changes made outside the form', async () => {
    const wrapper = mount(App);
    wrapper.vm.filters.query = 'Testing';
    wrapper.vm.filters.level = 'advanced';
    await nextTick();
    expect(document.title).toBe('Catalog: Testing');
    expect(saved()).toEqual({ query: 'Testing', level: 'advanced' });
  });
});
