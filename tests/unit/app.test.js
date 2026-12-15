import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { repairScreen } from '../../src/repair-screen.js';

const originalScreen = { ...repairScreen };

afterEach(() => {
  Object.assign(repairScreen, originalScreen);
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('main.js', () => {
  beforeEach(() => {
    vi.resetModules();
    document.body.innerHTML = '<div id="app"></div>';
  });

  it('loads the root component without import errors', async () => {
    await expect(import('../../src/main.js')).resolves.toBeDefined();
  });

  it('shows the repaired screen inside the #app container', async () => {
    await import('../../src/main.js');

    const container = document.querySelector('#app');
    expect(container.querySelector('.repair-screen')).not.toBeNull();
    expect(container.querySelector('h1').textContent).toBe('Starter Recovery');
  });

  it('mounts without a Vue warning about the mount target', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await import('../../src/main.js');

    const mountWarnings = warn.mock.calls.filter((call) => String(call[0]).includes('Failed to mount'));
    expect(mountWarnings).toEqual([]);
  });
});

describe('App.vue', () => {
  it('renders without Vue warnings', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    let error = null;
    try {
      mount(App);
    } catch (e) {
      error = e;
    }
    expect(error).toBeNull();
    expect(warn).not.toHaveBeenCalled();
  });

  it('shows the product label in .eyebrow', () => {
    const wrapper = mount(App);
    expect(wrapper.get('.eyebrow').text()).toBe('EduTec Vue');
  });

  it('shows the title, project status and owner', () => {
    const wrapper = mount(App);
    expect(wrapper.get('h1').text()).toBe('Starter Recovery');
    expect(wrapper.text()).toContain('Статус проекта: repaired');
    expect(wrapper.text()).toContain('Владелец: Denis');
  });

  it('shows the note and exactly one action button', () => {
    const wrapper = mount(App);
    expect(wrapper.text()).toContain('Точка входа снова связана с корневым экраном.');
    const buttons = wrapper.findAll('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0].text()).toBe('Проверить старт');
  });

  it('takes every text from the data module', () => {
    Object.assign(repairScreen, {
      productLabel: 'Demo Label',
      title: 'Demo Title',
      status: 'broken',
      owner: 'Аня',
      note: 'Demo note',
      ctaLabel: 'Demo Action',
    });

    const wrapper = mount(App);
    expect(wrapper.get('.eyebrow').text()).toBe('Demo Label');
    expect(wrapper.get('h1').text()).toBe('Demo Title');
    expect(wrapper.text()).toContain('Статус проекта: broken');
    expect(wrapper.text()).toContain('Владелец: Аня');
    expect(wrapper.text()).toContain('Demo note');
    expect(wrapper.get('button').text()).toBe('Demo Action');
  });
});
