import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { createSSRApp, nextTick } from 'vue';
import { renderToString } from 'vue/server-renderer';
import App from '../../src/App.vue';
import { readTheme, saveTheme } from '../../src/browser.js';

function blockStorage() {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('storage is blocked');
  });
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('storage is blocked');
  });
}

describe('browser access in the browser', () => {
  beforeEach(() => {
    localStorage.clear();
    window.innerWidth = 1024;
    document.body.innerHTML = '';
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('reads a saved theme and falls back to light for a missing or unknown value', () => {
    expect(readTheme()).toBe('light');
    localStorage.setItem('theme', 'dark');
    expect(readTheme()).toBe('dark');
    localStorage.setItem('theme', 'purple');
    expect(readTheme()).toBe('light');
  });

  it('falls back to light when storage throws', () => {
    blockStorage();
    expect(readTheme()).toBe('light');
  });

  it('saves the theme and does not throw when storage is blocked', () => {
    saveTheme('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    blockStorage();
    expect(() => saveTheme('light')).not.toThrow();
  });

  it('shows the saved theme and the window width after mounting', async () => {
    localStorage.setItem('theme', 'dark');
    const wrapper = mount(App);
    await nextTick();
    expect(wrapper.get('.theme').text()).toBe('Theme: dark');
    expect(wrapper.get('.width').text()).toBe('Width: 1024px');
    expect(wrapper.get('main').classes()).toContain('theme-dark');
  });

  it('switches the theme and saves it', async () => {
    const wrapper = mount(App);
    await wrapper.get('button.toggle-theme').trigger('click');
    expect(wrapper.get('.theme').text()).toBe('Theme: dark');
    expect(wrapper.get('main').classes()).toContain('theme-dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    await wrapper.get('button.toggle-theme').trigger('click');
    expect(wrapper.get('.theme').text()).toBe('Theme: light');
    expect(localStorage.getItem('theme')).toBe('light');
  });

  it('follows resize while mounted and stops listening after unmount', async () => {
    const add = vi.spyOn(window, 'addEventListener');
    const remove = vi.spyOn(window, 'removeEventListener');
    const wrapper = mount(App);
    window.innerWidth = 480;
    window.dispatchEvent(new Event('resize'));
    await nextTick();
    expect(wrapper.get('.width').text()).toBe('Width: 480px');
    const added = add.mock.calls.filter(([type]) => type === 'resize');
    expect(added).toHaveLength(1);
    wrapper.unmount();
    expect(remove).toHaveBeenCalledWith('resize', added[0][1]);
  });

  it('keeps working when storage is blocked', async () => {
    blockStorage();
    const wrapper = mount(App);
    expect(wrapper.get('.theme').text()).toBe('Theme: light');
    await wrapper.get('button.toggle-theme').trigger('click');
    expect(wrapper.get('.theme').text()).toBe('Theme: dark');
  });

  it('hydrates the server HTML without a mismatch and then shows the saved theme', async () => {
    const html = await renderToString(createSSRApp(App));
    localStorage.setItem('theme', 'dark');
    document.body.innerHTML = `<div id="app">${html}</div>`;
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const app = createSSRApp(App);
    app.mount('#app');
    await nextTick();
    const messages = [...warn.mock.calls, ...error.mock.calls].flat().join(' ');
    expect(messages).not.toContain('Hydration');
    expect(document.querySelector('.theme').textContent).toBe('Theme: dark');
    expect(document.querySelector('.width').textContent).toBe('Width: 1024px');
    app.unmount();
  });
});
