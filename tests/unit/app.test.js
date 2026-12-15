import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import App from '../../src/App.vue';
import { useStatusStore } from '../../src/stores/status-store.js';
import { failNextSave, resetApi, saveCalls, setLatency } from '../../src/status-api.js';

let pinia;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  resetApi();
  setLatency(1000);
  pinia = createPinia();
  setActivePinia(pinia);
});

afterEach(() => {
  vi.useRealTimers();
});

function mountApp() {
  return mount(App, { global: { plugins: [pinia] } });
}

function row(wrapper, id) {
  return wrapper.get(`.post[data-id="${id}"]`);
}

async function answerServer() {
  await vi.advanceTimersByTimeAsync(1000);
  await flushPromises();
}

describe('optimistic status screen', () => {
  it('shows the posts and the published count', () => {
    const wrapper = mountApp();
    expect(row(wrapper, 'p1').get('.status').text()).toBe('draft');
    expect(row(wrapper, 'p1').get('.toggle').text()).toBe('Publish');
    expect(row(wrapper, 'p2').get('.toggle').text()).toBe('Unpublish');
    expect(wrapper.get('.count').text()).toBe('Published: 1');
  });

  it('shows the new status right after the click, before the server answers', async () => {
    const wrapper = mountApp();
    await row(wrapper, 'p1').get('.toggle').trigger('click');
    expect(row(wrapper, 'p1').get('.status').text()).toBe('published');
    expect(wrapper.get('.count').text()).toBe('Published: 2');
    expect(saveCalls).toEqual([{ id: 'p1', status: 'published' }]);
  });

  it('disables the button and shows Saving... until the server answers', async () => {
    const wrapper = mountApp();
    await row(wrapper, 'p1').get('.toggle').trigger('click');
    expect(row(wrapper, 'p1').get('.toggle').attributes('disabled')).toBeDefined();
    expect(row(wrapper, 'p1').find('.saving').exists()).toBe(true);
    expect(row(wrapper, 'p2').find('.saving').exists()).toBe(false);
    await answerServer();
    expect(row(wrapper, 'p1').get('.toggle').attributes('disabled')).toBeUndefined();
    expect(row(wrapper, 'p1').find('.saving').exists()).toBe(false);
  });

  it('keeps the new status after a successful save', async () => {
    const wrapper = mountApp();
    await row(wrapper, 'p1').get('.toggle').trigger('click');
    await answerServer();
    expect(row(wrapper, 'p1').get('.status').text()).toBe('published');
    expect(row(wrapper, 'p1').get('.toggle').text()).toBe('Unpublish');
    expect(wrapper.find('.error').exists()).toBe(false);
  });

  it('rolls back and shows an error when the save fails', async () => {
    const wrapper = mountApp();
    failNextSave();
    await row(wrapper, 'p1').get('.toggle').trigger('click');
    expect(row(wrapper, 'p1').get('.status').text()).toBe('published');
    await answerServer();
    expect(row(wrapper, 'p1').get('.status').text()).toBe('draft');
    expect(wrapper.get('.count').text()).toBe('Published: 1');
    expect(wrapper.get('.error').text()).toBe('Could not save "Release notes": Server rejected the change');
  });

  it('clears the error on the next save', async () => {
    const wrapper = mountApp();
    failNextSave();
    await row(wrapper, 'p1').get('.toggle').trigger('click');
    await answerServer();
    expect(wrapper.find('.error').exists()).toBe(true);
    await row(wrapper, 'p1').get('.toggle').trigger('click');
    expect(wrapper.find('.error').exists()).toBe(false);
    await answerServer();
    expect(row(wrapper, 'p1').get('.status').text()).toBe('published');
  });
});

describe('status store', () => {
  it('sends one request when the action is called twice during a save', async () => {
    const store = useStatusStore();
    store.setStatus('p1', 'published');
    store.setStatus('p1', 'published');
    store.setStatus('p1', 'draft');
    expect(saveCalls).toHaveLength(1);
    await answerServer();
    expect(store.posts[0].status).toBe('published');
    expect(store.pending).toEqual([]);
  });

  it('rolls back to the previous status, not to draft', async () => {
    const store = useStatusStore();
    failNextSave();
    const saving = store.setStatus('p2', 'draft');
    expect(store.posts[1].status).toBe('draft');
    await answerServer();
    await saving;
    expect(store.posts[1].status).toBe('published');
    expect(store.publishedCount).toBe(1);
  });

  it('rolls back only the post whose save failed', async () => {
    const store = useStatusStore();
    failNextSave();
    store.setStatus('p1', 'published');
    store.setStatus('p2', 'draft');
    expect(store.pending).toEqual(['p1', 'p2']);
    await answerServer();
    expect(store.posts.map((post) => post.status)).toEqual(['draft', 'draft']);
    expect(store.publishedCount).toBe(0);
    expect(store.pending).toEqual([]);
  });
});

describe('entry point', () => {
  it('mounts the app with Pinia from main.js', async () => {
    document.body.innerHTML = '<div id="app"></div>';
    await import('../../src/main.js');
    expect(document.querySelector('#app .count').textContent).toBe('Published: 1');
    document.body.innerHTML = '';
  });
});
