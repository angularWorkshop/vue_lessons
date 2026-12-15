import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';

let pinia;

beforeEach(() => {
  vi.resetModules();
  pinia = createPinia();
  setActivePinia(pinia);
  document.body.innerHTML = '';
});

async function loadStores() {
  const { usePermissionsStore } = await import('../../src/stores/permissions-store.js');
  const { useAuthStore } = await import('../../src/stores/auth-store.js');
  return { auth: useAuthStore(), permissions: usePermissionsStore() };
}

async function mountApp() {
  const { default: App } = await import('../../src/App.vue');
  return mount(App, { global: { plugins: [pinia] } });
}

describe('store modules', () => {
  it('loads when the auth store is imported first', async () => {
    const authModule = await import('../../src/stores/auth-store.js');
    const permissionsModule = await import('../../src/stores/permissions-store.js');
    expect(authModule.useAuthStore().role).toBe('viewer');
    expect(permissionsModule.usePermissionsStore().summary).toBe('read only');
  });

  it('does not write into the permissions store when the role changes', async () => {
    const { auth, permissions } = await loadStores();
    const mutations = [];
    permissions.$subscribe((mutation) => mutations.push(mutation.type), { flush: 'sync' });
    auth.promote();
    auth.reset();
    expect(mutations).toEqual([]);
  });
});

describe('permissions store', () => {
  it('gives a viewer read only access', async () => {
    const { permissions } = await loadStores();
    expect(permissions.canEdit).toBe(false);
    expect(permissions.summary).toBe('read only');
  });

  it('lets editors and admins edit', async () => {
    const { auth, permissions } = await loadStores();
    auth.promote();
    expect(auth.role).toBe('editor');
    expect(permissions.canEdit).toBe(true);
    auth.promote();
    auth.promote();
    expect(auth.role).toBe('admin');
    expect(permissions.canEdit).toBe(true);
    expect(permissions.summary).toBe('can edit');
  });

  it('returns to read only after reset', async () => {
    const { auth, permissions } = await loadStores();
    auth.promote();
    auth.reset();
    expect(permissions.canEdit).toBe(false);
    expect(permissions.summary).toBe('read only');
  });

  it('follows a role changed with $patch', async () => {
    const { auth, permissions } = await loadStores();
    auth.$patch({ role: 'admin' });
    expect(permissions.summary).toBe('can edit');
    auth.$patch({ role: 'viewer' });
    expect(permissions.summary).toBe('read only');
  });
});

describe('screen', () => {
  it('shows viewer / read only after mount', async () => {
    const wrapper = await mountApp();
    expect(wrapper.get('.access').text()).toBe('viewer / read only');
  });

  it('updates the line after Promote and Reset', async () => {
    const wrapper = await mountApp();
    await wrapper.get('.promote').trigger('click');
    expect(wrapper.get('.access').text()).toBe('editor / can edit');
    await wrapper.get('.promote').trigger('click');
    expect(wrapper.get('.access').text()).toBe('admin / can edit');
    await wrapper.get('.reset').trigger('click');
    expect(wrapper.get('.access').text()).toBe('viewer / read only');
  });

  it('changes the role only through auth store actions', async () => {
    const wrapper = await mountApp();
    const { useAuthStore } = await import('../../src/stores/auth-store.js');
    const calls = [];
    useAuthStore().$onAction(({ name }) => calls.push(name));
    await wrapper.get('.promote').trigger('click');
    await wrapper.get('.reset').trigger('click');
    expect(calls).toEqual(['promote', 'reset']);
  });

  it('mounts the app with Pinia from main.js', async () => {
    document.body.innerHTML = '<div id="app"></div>';
    await import('../../src/main.js');
    await flushPromises();
    expect(document.querySelector('#app .access').textContent).toBe('viewer / read only');
  });
});
