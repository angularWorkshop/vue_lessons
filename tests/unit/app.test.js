import { beforeEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import App from '../../src/App.vue';
import { useFiltersStore } from '../../src/stores/filters-store.js';
import { usePermissionsStore } from '../../src/stores/permissions-store.js';
import { useSelectionStore } from '../../src/stores/selection-store.js';

let pinia;

beforeEach(() => {
  pinia = createPinia();
  setActivePinia(pinia);
});

describe('permissions store', () => {
  it('is read only with nothing selected', () => {
    const permissions = usePermissionsStore();
    expect(permissions.canEdit).toBe(false);
    expect(permissions.reason).toBe('Select an item first');
  });

  it('asks for advanced mode when only an item is selected', () => {
    useSelectionStore().select('item-1');
    const permissions = usePermissionsStore();
    expect(permissions.canEdit).toBe(false);
    expect(permissions.reason).toBe('Switch to advanced mode');
  });

  it('asks for a selection when only advanced mode is on', () => {
    useFiltersStore().setLevel('advanced');
    const permissions = usePermissionsStore();
    expect(permissions.canEdit).toBe(false);
    expect(permissions.reason).toBe('Select an item first');
  });

  it('allows editing with a selection in advanced mode, in any order', () => {
    const permissions = usePermissionsStore();
    useFiltersStore().setLevel('advanced');
    useSelectionStore().select('item-2');
    expect(permissions.canEdit).toBe(true);
    expect(permissions.reason).toBe('Ready to edit');
  });

  it('locks editing again when the level or the selection goes back', () => {
    const permissions = usePermissionsStore();
    useSelectionStore().select('item-1');
    useFiltersStore().setLevel('advanced');
    expect(permissions.canEdit).toBe(true);
    useFiltersStore().setLevel('all');
    expect(permissions.canEdit).toBe(false);

    useFiltersStore().setLevel('advanced');
    expect(permissions.canEdit).toBe(true);
    useSelectionStore().clear();
    expect(permissions.canEdit).toBe(false);
  });

  it('counts denied edit attempts and lets allowed ones through', () => {
    const permissions = usePermissionsStore();
    expect(permissions.tryEdit()).toBe(false);
    expect(permissions.tryEdit()).toBe(false);
    expect(permissions.deniedAttempts).toBe(2);

    useSelectionStore().select('item-1');
    useFiltersStore().setLevel('advanced');
    expect(permissions.tryEdit()).toBe(true);
    expect(permissions.deniedAttempts).toBe(2);
  });
});

describe('admin screen', () => {
  function mountApp() {
    return mount(App, { global: { plugins: [pinia] } });
  }

  it('starts read only with a disabled Edit button and a hint', () => {
    const wrapper = mountApp();
    expect(wrapper.get('.status').text()).toBe('all / none / read only');
    expect(wrapper.get('.reason').text()).toBe('Select an item first');
    expect(wrapper.get('button.edit').attributes('disabled')).toBeDefined();
  });

  it('enables editing after a selection and advanced mode', async () => {
    const wrapper = mountApp();
    await wrapper.findAll('button.item')[0].trigger('click');
    expect(wrapper.get('.reason').text()).toBe('Switch to advanced mode');
    await wrapper.findAll('button.level')[1].trigger('click');
    expect(wrapper.get('.status').text()).toBe('advanced / item-1 / can edit');
    expect(wrapper.get('button.edit').attributes('disabled')).toBeUndefined();

    await wrapper.get('button.edit').trigger('click');
    expect(wrapper.get('.message').text()).toBe('Editing item-1');
  });

  it('goes back to read only after Clear selection', async () => {
    const wrapper = mountApp();
    await wrapper.findAll('button.level')[1].trigger('click');
    await wrapper.findAll('button.item')[1].trigger('click');
    expect(wrapper.get('.status').text()).toBe('advanced / item-2 / can edit');
    await wrapper.get('button.clear').trigger('click');
    expect(wrapper.get('.status').text()).toBe('advanced / none / read only');
    expect(wrapper.get('button.edit').attributes('disabled')).toBeDefined();
  });
});
