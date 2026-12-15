import { beforeEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import App from '../../src/App.vue';
import PreviewCard from '../../src/components/PreviewCard.vue';
import SettingsPanel from '../../src/components/SettingsPanel.vue';
import { usePreferencesStore } from '../../src/stores/preferences-store.js';

let pinia;

beforeEach(() => {
  pinia = createPinia();
  setActivePinia(pinia);
});

function mountWithStore(component) {
  return mount(component, { global: { plugins: [pinia] } });
}

describe('preferences store', () => {
  it('starts with the light theme and comfortable density', () => {
    const prefs = usePreferencesStore();
    expect(prefs.theme).toBe('light');
    expect(prefs.density).toBe('comfortable');
    expect(prefs.isDark).toBe(false);
    expect(prefs.panelClass).toBe('theme-light density-comfortable');
  });

  it('toggles the theme back and forth', () => {
    const prefs = usePreferencesStore();
    prefs.toggleTheme();
    expect(prefs.theme).toBe('dark');
    expect(prefs.isDark).toBe(true);
    prefs.toggleTheme();
    expect(prefs.theme).toBe('light');
  });

  it('accepts only known density values', () => {
    const prefs = usePreferencesStore();
    prefs.setDensity('compact');
    expect(prefs.density).toBe('compact');
    prefs.setDensity('huge');
    expect(prefs.density).toBe('compact');
    expect(prefs.panelClass).toBe('theme-light density-compact');
  });

  it('resets both values', () => {
    const prefs = usePreferencesStore();
    prefs.toggleTheme();
    prefs.setDensity('compact');
    prefs.reset();
    expect(prefs.theme).toBe('light');
    expect(prefs.density).toBe('comfortable');
  });
});

describe('components without props', () => {
  it('changes the store from SettingsPanel mounted on its own', async () => {
    const panel = mountWithStore(SettingsPanel);
    await panel.get('button.toggle-theme').trigger('click');
    expect(usePreferencesStore().theme).toBe('dark');
  });

  it('shows changes made in SettingsPanel inside a separately mounted PreviewCard', async () => {
    const panel = mountWithStore(SettingsPanel);
    const card = mountWithStore(PreviewCard);
    expect(card.get('.summary').text()).toBe('light / comfortable');

    await panel.findAll('button.density')[1].trigger('click');
    await panel.get('button.toggle-theme').trigger('click');
    expect(card.get('.summary').text()).toBe('dark / compact');
    expect(card.find('.note').exists()).toBe(true);
  });

  it('marks the current density button with aria-pressed', async () => {
    const panel = mountWithStore(SettingsPanel);
    const buttons = panel.findAll('button.density');
    expect(buttons.map((button) => button.text())).toEqual(['comfortable', 'compact']);
    await buttons[1].trigger('click');
    expect(buttons[0].attributes('aria-pressed')).toBe('false');
    expect(buttons[1].attributes('aria-pressed')).toBe('true');
  });
});

describe('App.vue', () => {
  it('puts the store classes on the panel and follows the buttons', async () => {
    const wrapper = mountWithStore(App);
    const panel = wrapper.get('section.panel');
    expect(panel.classes()).toEqual(expect.arrayContaining(['theme-light', 'density-comfortable']));

    await wrapper.get('button.toggle-theme').trigger('click');
    expect(panel.classes()).toContain('theme-dark');
    expect(wrapper.get('.summary').text()).toBe('dark / comfortable');

    await wrapper.get('button.reset').trigger('click');
    expect(panel.classes()).toContain('theme-light');
  });

  it('reacts when the store changes outside the screen', async () => {
    const wrapper = mountWithStore(App);
    usePreferencesStore().setDensity('compact');
    await wrapper.vm.$nextTick();
    expect(wrapper.get('section.panel').classes()).toContain('density-compact');
    expect(wrapper.get('.summary').text()).toBe('light / compact');
  });
});
