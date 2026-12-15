import { beforeEach, describe, expect, it } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { rejectSearch, resetSearches, resolveSearch } from '../../src/api.js';

async function search(wrapper, text) {
  await wrapper.get('input').setValue(text);
  await wrapper.get('button').trigger('click');
}

function titles(wrapper) {
  return wrapper.findAll('li').map((li) => li.text());
}

describe('stale response guard', () => {
  beforeEach(() => {
    resetSearches();
  });

  it('shows the results of a single search', async () => {
    const wrapper = mount(App);
    await search(wrapper, 'vue');
    resolveSearch('vue', [{ id: 'v1', title: 'Vue result' }]);
    await flushPromises();
    expect(titles(wrapper)).toEqual(['Vue result']);
  });

  it('ignores an older answer that arrives after the newer one', async () => {
    const wrapper = mount(App);
    await search(wrapper, 'old');
    await search(wrapper, 'new');

    resolveSearch('new', [{ id: 'n1', title: 'New result' }]);
    await flushPromises();
    resolveSearch('old', [{ id: 'o1', title: 'Old result' }]);
    await flushPromises();

    expect(titles(wrapper)).toEqual(['New result']);
  });

  it('ignores an older answer that arrives while the newer search is pending', async () => {
    const wrapper = mount(App);
    await search(wrapper, 'old');
    await search(wrapper, 'new');

    resolveSearch('old', [{ id: 'o1', title: 'Old result' }]);
    await flushPromises();
    expect(titles(wrapper)).toEqual([]);

    resolveSearch('new', [{ id: 'n1', title: 'New result' }]);
    await flushPromises();
    expect(titles(wrapper)).toEqual(['New result']);
  });

  it('shows Searching... until the latest answer arrives', async () => {
    const wrapper = mount(App);
    await search(wrapper, 'vue');
    expect(wrapper.text()).toContain('Searching...');

    resolveSearch('vue', []);
    await flushPromises();
    expect(wrapper.text()).not.toContain('Searching...');
  });

  it('keeps Searching... when only an older answer has arrived', async () => {
    const wrapper = mount(App);
    await search(wrapper, 'old');
    await search(wrapper, 'new');

    resolveSearch('old', [{ id: 'o1', title: 'Old result' }]);
    await flushPromises();
    expect(wrapper.text()).toContain('Searching...');
  });

  it('shows the error of the latest search', async () => {
    const wrapper = mount(App);
    await search(wrapper, 'vue');
    rejectSearch('vue', 'timeout');
    await flushPromises();
    expect(wrapper.text()).toContain('Error: timeout');
    expect(wrapper.text()).not.toContain('Searching...');
  });

  it('ignores the error of an older search', async () => {
    const wrapper = mount(App);
    await search(wrapper, 'old');
    await search(wrapper, 'new');

    rejectSearch('old', 'timeout');
    await flushPromises();
    expect(wrapper.text()).not.toContain('Error: timeout');
    expect(wrapper.text()).toContain('Searching...');

    resolveSearch('new', [{ id: 'n1', title: 'New result' }]);
    await flushPromises();
    expect(titles(wrapper)).toEqual(['New result']);
  });

  it('keeps the error of the latest search when an older answer arrives later', async () => {
    const wrapper = mount(App);
    await search(wrapper, 'old');
    await search(wrapper, 'new');

    rejectSearch('new', 'offline');
    await flushPromises();
    resolveSearch('old', [{ id: 'o1', title: 'Old result' }]);
    await flushPromises();

    expect(wrapper.text()).toContain('Error: offline');
    expect(titles(wrapper)).toEqual([]);
  });

  it('clears the previous error when a new search starts', async () => {
    const wrapper = mount(App);
    await search(wrapper, 'vue');
    rejectSearch('vue', 'timeout');
    await flushPromises();

    await search(wrapper, 'pinia');
    expect(wrapper.text()).not.toContain('Error: timeout');
    expect(wrapper.text()).toContain('Searching...');
  });
});
