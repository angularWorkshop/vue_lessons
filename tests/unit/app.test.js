import { afterEach, describe, expect, it, vi } from 'vitest';
import { reactive } from 'vue';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import ThemePanel from '../../src/components/ThemePanel.vue';
import ThemeBadge from '../../src/components/ThemeBadge.vue';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('theme context via provide/inject', () => {
  it('renders the default theme', () => {
    const wrapper = mount(App);
    expect(wrapper.get('.badge').text()).toBe('Theme: light / sky');
    expect(wrapper.get('.badge').classes()).toEqual(['badge', 'light']);
  });

  it('updates the deep badge after a toggle', async () => {
    const wrapper = mount(App);
    await wrapper.get('.toggle').trigger('click');
    expect(wrapper.get('.badge').text()).toBe('Theme: dark / amber');
    expect(wrapper.get('.badge').classes()).toContain('dark');
  });

  it('returns to light / sky after a second toggle', async () => {
    const wrapper = mount(App);
    await wrapper.get('.toggle').trigger('click');
    await wrapper.get('.toggle').trigger('click');
    expect(wrapper.get('.badge').text()).toBe('Theme: light / sky');
    expect(wrapper.get('.badge').classes()).not.toContain('dark');
  });

  it('passes nothing through the middle panel', () => {
    const wrapper = mount(App);
    expect(wrapper.findComponent(ThemePanel).props()).toEqual({});
  });

  it('shows the provided theme in ThemeBadge and follows its changes', async () => {
    const theme = reactive({ mode: 'dark', accent: 'mint' });
    const badge = mount(ThemeBadge, { global: { provide: { 'theme-context': theme } } });
    expect(badge.text()).toBe('Theme: dark / mint');
    expect(badge.classes()).toContain('dark');
    theme.accent = 'rose';
    await badge.vm.$nextTick();
    expect(badge.text()).toBe('Theme: dark / rose');
  });

  it('falls back to light / sky outside a screen without warnings', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const badge = mount(ThemeBadge);
    expect(badge.text()).toBe('Theme: light / sky');
    expect(warn).not.toHaveBeenCalled();
  });

  it('keeps two screens apart', async () => {
    const first = mount(App);
    const second = mount(App);
    await first.get('.toggle').trigger('click');
    expect(first.get('.badge').text()).toBe('Theme: dark / amber');
    expect(second.get('.badge').text()).toBe('Theme: light / sky');
  });
});
