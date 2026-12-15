import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { defineComponent, h } from 'vue';
import App from '../../src/App.vue';
import { setMode } from '../../src/api.js';
import { useRemoteList } from '../../src/useRemoteList.js';

function mountWithList(loader) {
  let list;
  const Host = defineComponent({
    setup() {
      list = useRemoteList(loader);
      return () => h('div');
    },
  });
  const wrapper = mount(Host);
  return { wrapper, list };
}

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

describe('useRemoteList', () => {
  it('starts in the loading state and calls the loader once after mount', () => {
    const loader = vi.fn(() => new Promise(() => {}));
    const { list } = mountWithList(loader);
    expect(list.state.isLoading).toBe(true);
    expect(list.state.error).toBe(null);
    expect(loader).toHaveBeenCalledTimes(1);
  });

  it('stores the items and turns loading off after success', async () => {
    const { list } = mountWithList(() => Promise.resolve([{ id: 'a', title: 'A' }]));
    await flushPromises();
    expect(list.state.isLoading).toBe(false);
    expect(list.state.items).toEqual([{ id: 'a', title: 'A' }]);
  });

  it('stores the error message and clears the items after a failure', async () => {
    const loader = vi.fn()
      .mockResolvedValueOnce([{ id: 'a', title: 'A' }])
      .mockRejectedValueOnce(new Error('offline'));
    const { list } = mountWithList(loader);
    await flushPromises();

    await list.load();
    expect(list.state.isLoading).toBe(false);
    expect(list.state.error).toBe('offline');
    expect(list.state.items).toEqual([]);
  });

  it('clears the old error and shows loading while a new load is pending', async () => {
    const next = deferred();
    const loader = vi.fn()
      .mockRejectedValueOnce(new Error('offline'))
      .mockReturnValueOnce(next.promise);
    const { list } = mountWithList(loader);
    await flushPromises();
    expect(list.state.error).toBe('offline');

    const pending = list.load();
    expect(list.state.isLoading).toBe(true);
    expect(list.state.error).toBe(null);

    next.resolve([{ id: 'b', title: 'B' }]);
    await pending;
    expect(list.state.isLoading).toBe(false);
    expect(list.state.items).toEqual([{ id: 'b', title: 'B' }]);
  });

  it('gives every component its own state', async () => {
    const first = mountWithList(() => Promise.resolve([{ id: 'a', title: 'A' }]));
    const second = mountWithList(() => Promise.reject(new Error('offline')));
    await flushPromises();
    expect(first.list.state.items).toHaveLength(1);
    expect(first.list.state.error).toBe(null);
    expect(second.list.state.items).toHaveLength(0);
    expect(second.list.state.error).toBe('offline');
  });
});

describe('App.vue', () => {
  beforeEach(() => {
    setMode('success');
  });

  it('shows Loading... first and then the lessons', async () => {
    const wrapper = mount(App);
    expect(wrapper.text()).toContain('Loading...');
    await flushPromises();
    expect(wrapper.findAll('li').map((li) => li.text())).toEqual(['Vue Intro', 'Router Lab']);
    expect(wrapper.text()).not.toContain('Loading...');
  });

  it('shows Nothing found without a list for an empty answer', async () => {
    setMode('empty');
    const wrapper = mount(App);
    await flushPromises();
    expect(wrapper.text()).toContain('Nothing found');
    expect(wrapper.find('ul').exists()).toBe(false);
  });

  it('shows the error with a Retry button that loads the list again', async () => {
    setMode('error');
    const wrapper = mount(App);
    await flushPromises();
    expect(wrapper.text()).toContain('Error: network');
    expect(wrapper.text()).not.toContain('Nothing found');

    setMode('success');
    await wrapper.get('button').trigger('click');
    await flushPromises();
    expect(wrapper.findAll('li')).toHaveLength(2);
    expect(wrapper.text()).not.toContain('Error: network');
  });
});
