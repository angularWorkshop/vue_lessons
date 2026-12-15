import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { router } from '../../src/router.js';
import { authState, login, resetAuth } from '../../src/auth.js';

let wrapper;

async function open(path) {
  await router.push(path);
  await router.isReady();
  wrapper = mount(App, { global: { plugins: [router] } });
  await flushPromises();
  return wrapper;
}

async function clickLogin() {
  await wrapper.get('.login').trigger('click');
  await flushPromises();
}

function current() {
  return router.currentRoute.value;
}

beforeEach(() => {
  resetAuth();
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe('auth guard with return after login', () => {
  it('sends a guest from /admin to the login page and remembers the target', async () => {
    await open('/admin');
    expect(current().path).toBe('/login');
    expect(current().query.redirect).toBe('/admin');
    expect(wrapper.text()).toContain('Login');
    expect(wrapper.text()).not.toContain('Admin Area');
  });

  it('remembers the full target address, including its query', async () => {
    await open('/admin/reports?period=month');
    expect(current().path).toBe('/login');
    expect(current().query.redirect).toBe('/admin/reports?period=month');
  });

  it('returns to the remembered page after login', async () => {
    await open('/admin/reports?period=month');
    await clickLogin();
    expect(authState.isLoggedIn).toBe(true);
    expect(current().fullPath).toBe('/admin/reports?period=month');
    expect(wrapper.get('.period').text()).toBe('Period: month');
  });

  it('lets a logged-in user open admin pages without a detour', async () => {
    login();
    await open('/admin');
    expect(current().fullPath).toBe('/admin');
    expect(wrapper.text()).toContain('Admin Area');
  });

  it('keeps public pages open and does not loop on /login', async () => {
    await open('/');
    expect(current().fullPath).toBe('/');
    expect(wrapper.text()).toContain('Home');
    wrapper.unmount();

    await open('/login');
    expect(current().fullPath).toBe('/login');
    expect(wrapper.get('.login').exists()).toBe(true);

    await router.push('/admin');
    await flushPromises();
    expect(current().fullPath).toBe('/login?redirect=/admin');
  });

  it('ignores redirect targets outside the app or back to login', async () => {
    for (const target of ['https://evil.example', '//evil.example', '/login']) {
      resetAuth();
      await open(`/login?redirect=${encodeURIComponent(target)}`);
      await clickLogin();
      expect(current().fullPath, `after redirect=${target}`).toBe('/');
      wrapper.unmount();
      wrapper = undefined;
    }

    resetAuth();
    await open('/admin');
    await clickLogin();
    expect(current().fullPath).toBe('/admin');
  });

  it('protects admin pages again after logout', async () => {
    login();
    await open('/admin');
    await wrapper.get('.logout').trigger('click');
    await flushPromises();
    expect(current().fullPath).toBe('/');

    await router.push('/admin');
    await flushPromises();
    expect(current().path).toBe('/login');
  });
});
