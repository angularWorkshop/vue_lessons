import { beforeEach, describe, expect, it } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import App from '../../src/App.vue';
import { parseUserId } from '../../src/route-types.ts';
import { router } from '../../src/router.ts';
import { useUsersStore } from '../../src/stores/users.ts';

let pinia;

beforeEach(() => {
  pinia = createPinia();
  setActivePinia(pinia);
});

async function open(path) {
  await router.push(path);
  await router.isReady();
  const wrapper = mount(App, { global: { plugins: [pinia, router] } });
  await flushPromises();
  return wrapper;
}

describe('parseUserId', () => {
  it('accepts positive whole numbers and rejects the rest', () => {
    expect(parseUserId('42')).toBe(42);
    expect(parseUserId(['5', '6'])).toBe(5);
    expect(parseUserId('0')).toBe(null);
    expect(parseUserId('-3')).toBe(null);
    expect(parseUserId('2.5')).toBe(null);
    expect(parseUserId('abc')).toBe(null);
    expect(parseUserId('')).toBe(null);
    expect(parseUserId(undefined)).toBe(null);
  });
});

describe('users store', () => {
  it('finds a user by id or returns undefined', () => {
    const store = useUsersStore();
    expect(store.byId(2)).toEqual({ id: 2, name: 'Oleg', role: 'editor' });
    expect(store.byId(9)).toBeUndefined();
  });

  it('renames with a trimmed name and refuses an empty name or unknown id', () => {
    const store = useUsersStore();
    expect(store.rename(1, '  Nina K  ')).toBe(true);
    expect(store.byId(1).name).toBe('Nina K');
    expect(store.rename(1, '   ')).toBe(false);
    expect(store.byId(1).name).toBe('Nina K');
    expect(store.rename(9, 'Ghost')).toBe(false);
  });

  it('changes the role and ignores an unknown id', () => {
    const store = useUsersStore();
    store.setRole(1, 'admin');
    expect(store.byId(1).role).toBe('admin');
    expect(() => store.setRole(9, 'admin')).not.toThrow();
  });
});

describe('editing screen', () => {
  it('fills the form from the user in the address', async () => {
    const wrapper = await open('/users/2');
    expect(wrapper.get('.name').element.value).toBe('Oleg');
    expect(wrapper.get('.role').element.value).toBe('editor');
  });

  it('saves the changes and returns to the list', async () => {
    const wrapper = await open('/users/2');
    await wrapper.get('.name').setValue('Oleg P');
    await wrapper.get('.role').setValue('admin');
    await wrapper.get('form').trigger('submit');
    await flushPromises();
    expect(router.currentRoute.value.path).toBe('/users');
    expect(wrapper.findAll('.user').map((li) => li.text())).toContain('Oleg P (admin)');
  });

  it('shows an error and stays on the form for an empty name', async () => {
    const wrapper = await open('/users/1');
    await wrapper.get('.name').setValue('  ');
    await wrapper.get('form').trigger('submit');
    await flushPromises();
    expect(wrapper.get('.error').text()).toBe('Name is required');
    expect(router.currentRoute.value.path).toBe('/users/1');
    expect(useUsersStore().byId(1).name).toBe('Nina');
  });

  it('explains a wrong id and a missing user', async () => {
    const wrong = await open('/users/abc');
    expect(wrong.get('.invalid').text()).toBe('Invalid user id');
    expect(wrong.find('form').exists()).toBe(false);
    const missing = await open('/users/9');
    expect(missing.get('.missing').text()).toBe('User 9 not found');
  });

  it('follows the address when it changes to another user', async () => {
    const wrapper = await open('/users/1');
    await router.push('/users/3');
    await flushPromises();
    expect(wrapper.get('.name').element.value).toBe('Anna');
    expect(wrapper.get('.role').element.value).toBe('admin');
  });
});
