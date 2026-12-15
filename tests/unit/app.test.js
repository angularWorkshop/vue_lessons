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

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe('nested dashboard routes', () => {
  it('shows the overview inside the layout at /dashboard', async () => {
    await open('/dashboard');
    const layout = wrapper.get('.layout');
    expect(layout.text()).toContain('Dashboard Layout');
    expect(layout.find('.page h2').text()).toBe('Overview');
  });

  it('shows the settings inside the same layout at /dashboard/settings', async () => {
    await open('/dashboard/settings');
    const layout = wrapper.get('.layout');
    expect(layout.text()).toContain('Dashboard Layout');
    expect(layout.find('.page h2').text()).toBe('Settings');
    expect(wrapper.findAll('.page')).toHaveLength(1);
  });

  it('redirects the root address to the dashboard overview', async () => {
    await open('/');
    expect(router.currentRoute.value.path).toBe('/dashboard');
    expect(wrapper.get('.layout .page h2').text()).toBe('Overview');
  });

  it('has links to both pages and marks the current one', async () => {
    await open('/dashboard');
    expect(link('Overview').attributes('href')).toBe('/dashboard');
    expect(link('Settings').attributes('href')).toBe('/dashboard/settings');

    await link('Settings').trigger('click');
    await flushPromises();
    expect(router.currentRoute.value.path).toBe('/dashboard/settings');
    expect(wrapper.get('.layout .page h2').text()).toBe('Settings');
    expect(link('Settings').classes()).toContain('router-link-exact-active');
    expect(link('Overview').classes()).not.toContain('router-link-exact-active');
  });

  it('keeps the layout and its state while switching pages', async () => {
    await open('/dashboard');
    await wrapper.get('.note').setValue('call the designer');

    await link('Settings').trigger('click');
    await flushPromises();
    await link('Overview').trigger('click');
    await flushPromises();

    expect(wrapper.get('.layout .page h2').text()).toBe('Overview');
    expect(wrapper.get('.note').element.value).toBe('call the designer');
  });

  it('shows the not found page without the layout for unknown addresses', async () => {
    for (const path of ['/missing', '/dashboard/nope']) {
      await open(path);
      expect(wrapper.text()).toContain('Page not found');
      expect(wrapper.find('.layout').exists()).toBe(false);
      expect(wrapper.get('a.home').attributes('href')).toBe('/dashboard');
      wrapper.unmount();
      wrapper = undefined;
    }
  });
});
