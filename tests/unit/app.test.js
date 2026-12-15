import { afterEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { router } from '../../src/router.js';

let wrapper;

async function open(path) {
  await router.push(path);
  await router.isReady();
  wrapper = mount(App, { global: { plugins: [router] } });
  await flushPromises();
  return wrapper;
}

function titles() {
  return wrapper.findAll('.course').map(item => item.text().replace(/\s*\(.*\)$/, ''));
}

function query() {
  return router.currentRoute.value.query;
}

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  vi.restoreAllMocks();
});

describe('catalog filters in the query string', () => {
  it('restores the filters from the address', async () => {
    await open('/?q=vue&level=advanced');
    expect(wrapper.get('.search').element.value).toBe('vue');
    expect(wrapper.get('.level').element.value).toBe('advanced');
    expect(titles()).toEqual(['Vue Router in depth', 'Testing Vue components']);
    expect(wrapper.get('.count').text()).toBe('2 of 5 courses');
  });

  it('writes the search into q and filters the list', async () => {
    await open('/');
    await wrapper.get('.search').setValue('pinia');
    await flushPromises();
    expect(query()).toEqual({ q: 'pinia' });
    expect(titles()).toEqual(['Pinia store patterns', 'First steps with Pinia']);
  });

  it('writes the level and leaves "all" out of the address', async () => {
    await open('/?q=vue');
    await wrapper.get('.level').setValue('beginner');
    await flushPromises();
    expect(query()).toEqual({ q: 'vue', level: 'beginner' });
    expect(titles()).toEqual(['Vue basics']);

    await wrapper.get('.level').setValue('all');
    await flushPromises();
    expect(query()).toEqual({ q: 'vue' });
    expect(titles()).toEqual(['Vue basics', 'Vue Router in depth', 'Testing Vue components']);
  });

  it('removes q from the address when the search is cleared', async () => {
    await open('/?q=vue&level=advanced');
    await wrapper.get('.search').setValue('');
    await flushPromises();
    expect(query()).toEqual({ level: 'advanced' });
    expect(titles()).toHaveLength(3);
  });

  it('follows the address when it changes while the screen is open', async () => {
    await open('/?q=pinia');
    await router.push('/?level=advanced');
    await flushPromises();
    expect(wrapper.get('.search').element.value).toBe('');
    expect(wrapper.get('.level').element.value).toBe('advanced');
    expect(titles()).toEqual(['Vue Router in depth', 'Pinia store patterns', 'Testing Vue components']);
  });

  it('replaces the address while typing instead of adding history entries', async () => {
    await open('/');
    const push = vi.spyOn(router, 'push');
    const replace = vi.spyOn(router, 'replace');
    await wrapper.get('.search').setValue('test');
    await flushPromises();
    expect(replace).toHaveBeenCalled();
    expect(push).not.toHaveBeenCalled();
    expect(query()).toEqual({ q: 'test' });
  });

  it('treats an unknown level in the address as "all"', async () => {
    await open('/?q=pinia&level=expert');
    expect(wrapper.get('.level').element.value).toBe('all');
    expect(titles()).toEqual(['Pinia store patterns', 'First steps with Pinia']);
  });

  it('shows an empty state when nothing matches', async () => {
    await open('/?q=react');
    expect(wrapper.find('.course').exists()).toBe(false);
    expect(wrapper.get('.empty').text()).toBe('No courses found');
    expect(wrapper.get('.count').text()).toBe('0 of 5 courses');
  });
});
