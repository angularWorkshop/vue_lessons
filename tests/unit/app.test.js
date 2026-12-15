import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import App from '../../src/App.vue';
import { useAuthStore } from '../../src/stores/auth-store.js';

describe('main.js', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('mounts the app with Pinia installed', async () => {
    setActivePinia(undefined);
    vi.resetModules();
    document.body.innerHTML = '<div id="app"></div>';
    await import('../../src/main.js');
    expect(document.querySelector('#app .greeting')?.textContent).toBe('Guest');
  });
});

describe('auth store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('starts as a guest', () => {
    const auth = useAuthStore();
    expect(auth.profile).toBe(null);
    expect(auth.isLoggedIn).toBe(false);
    expect(auth.displayName).toBe('Guest');
  });

  it('signs in with a trimmed name', () => {
    const auth = useAuthStore();
    auth.loginAs('  Nina ');
    expect(auth.profile).toEqual({ name: 'Nina' });
    expect(auth.isLoggedIn).toBe(true);
    expect(auth.displayName).toBe('Nina');
  });

  it('ignores an empty name', () => {
    const auth = useAuthStore();
    auth.loginAs('   ');
    expect(auth.profile).toBe(null);
    expect(auth.isLoggedIn).toBe(false);
  });

  it('signs out', () => {
    const auth = useAuthStore();
    auth.loginAs('Nina');
    auth.logout();
    expect(auth.profile).toBe(null);
    expect(auth.displayName).toBe('Guest');
  });
});

describe('screen', () => {
  let pinia;

  beforeEach(() => {
    pinia = createPinia();
    setActivePinia(pinia);
  });

  function mountApp() {
    return mount(App, { global: { plugins: [pinia] } });
  }

  it('shows Guest, the login form and no Logout button first', () => {
    const wrapper = mountApp();
    expect(wrapper.get('.greeting').text()).toBe('Guest');
    expect(wrapper.find('button.logout').exists()).toBe(false);
    expect(wrapper.get('.badge').text()).toBe('Not signed in');
  });

  it('signs in from the form and updates the badge too', async () => {
    const wrapper = mountApp();
    await wrapper.get('input').setValue('Nina');
    await wrapper.get('form').trigger('submit');
    expect(wrapper.get('.greeting').text()).toBe('Nina');
    expect(wrapper.get('.badge').text()).toBe('Nina');
    expect(wrapper.find('form').exists()).toBe(false);
  });

  it('signs out with Logout', async () => {
    const wrapper = mountApp();
    await wrapper.get('input').setValue('Nina');
    await wrapper.get('form').trigger('submit');
    await wrapper.get('button.logout').trigger('click');
    expect(wrapper.get('.greeting').text()).toBe('Guest');
    expect(wrapper.get('.badge').text()).toBe('Not signed in');
  });

  it('reacts to store changes made outside the component', async () => {
    const wrapper = mountApp();
    useAuthStore().loginAs('Oleg');
    await wrapper.vm.$nextTick();
    expect(wrapper.get('.greeting').text()).toBe('Oleg');
  });
});
