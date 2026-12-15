import { afterEach, describe, expect, it } from 'vitest';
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

function link(text) {
  const found = wrapper.findAll('.tabs a').find(item => item.text() === text);
  expect(found, `no link "${text}" in .tabs`).toBeDefined();
  return found;
}

async function go(text) {
  await link(text).trigger('click');
  await flushPromises();
}

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe('reports routes as a parent with children', () => {
  it('shows the summary inside the reports layout at /reports', async () => {
    await open('/reports');
    const layout = wrapper.get('.reports-layout');
    expect(layout.find('.reports-header h1').text()).toBe('Reports');
    expect(layout.get('.page h2').text()).toBe('Summary');
  });

  it('shows the detail inside the same layout at /reports/detail', async () => {
    await open('/reports/detail');
    const layout = wrapper.get('.reports-layout');
    expect(layout.find('.reports-header').exists()).toBe(true);
    expect(layout.get('.page h2').text()).toBe('Detail');
  });

  it('draws the header once, in the layout, not in the pages', async () => {
    for (const path of ['/reports', '/reports/detail']) {
      await open(path);
      expect(wrapper.findAll('.reports-header')).toHaveLength(1);
      expect(wrapper.get('.reports-layout').find('.reports-header').exists()).toBe(true);
      expect(wrapper.get('.page').find('.reports-header').exists()).toBe(false);
      wrapper.unmount();
      wrapper = undefined;
    }
  });

  it('keeps the old /reports/summary address working by redirecting to /reports', async () => {
    await open('/reports/summary');
    expect(router.currentRoute.value.path).toBe('/reports');
    expect(wrapper.get('.reports-layout .page h2').text()).toBe('Summary');
  });

  it('links to the new addresses and marks the current one', async () => {
    await open('/reports');
    expect(link('Summary').attributes('href')).toBe('/reports');
    expect(link('Detail').attributes('href')).toBe('/reports/detail');
    expect(link('Summary').classes()).toContain('router-link-exact-active');

    await go('Detail');
    expect(router.currentRoute.value.path).toBe('/reports/detail');
    expect(link('Detail').classes()).toContain('router-link-exact-active');
    expect(link('Summary').classes()).not.toContain('router-link-exact-active');
  });

  it('keeps the chosen period while moving between reports', async () => {
    await open('/reports');
    await wrapper.get('.period').setValue('month');

    await go('Detail');
    expect(wrapper.get('.reports-layout .page h2').text()).toBe('Detail');
    expect(wrapper.get('.period').element.value).toBe('month');

    await go('Summary');
    expect(wrapper.get('.period').element.value).toBe('month');
  });

  it('shows the not found page for unknown report addresses', async () => {
    await open('/reports/nope');
    expect(wrapper.text()).toContain('Page not found');
    expect(wrapper.find('.reports-layout').exists()).toBe(false);
  });
});
