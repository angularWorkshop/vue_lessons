import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const clickButton = async (wrapper, label) => {
  const button = wrapper.findAll('button').find((item) => item.text() === label);
  expect(button, `button "${label}"`).toBeDefined();
  await button.trigger('click');
};

const panelStyle = (wrapper) => wrapper.get('section.theme-panel').element.style;

describe('App.vue', () => {
  it('starts with the light class and the light colors', () => {
    const wrapper = mount(App);
    const panel = wrapper.get('section.theme-panel');
    expect(panel.classes()).toContain('theme-panel--light');
    expect(panelStyle(wrapper).backgroundColor).toBe('rgb(236, 253, 245)');
    expect(panelStyle(wrapper).color).toBe('rgb(18, 53, 36)');
    expect(panelStyle(wrapper).borderColor).toBe('rgb(66, 184, 131)');
  });

  it('switches the panel to the dark theme', async () => {
    const wrapper = mount(App);

    await clickButton(wrapper, 'Тёмная');

    const panel = wrapper.get('section.theme-panel');
    expect(panel.classes()).toContain('theme-panel--dark');
    expect(panel.classes()).not.toContain('theme-panel--light');
    expect(panelStyle(wrapper).backgroundColor).toBe('rgb(15, 23, 20)');
    expect(panelStyle(wrapper).color).toBe('rgb(243, 255, 249)');
    expect(panelStyle(wrapper).borderColor).toBe('rgb(109, 217, 171)');
    expect(wrapper.get('.eyebrow').text()).toBe('dark mode');
  });

  it('comes back to the light theme', async () => {
    const wrapper = mount(App);

    await clickButton(wrapper, 'Тёмная');
    await clickButton(wrapper, 'Светлая');

    const panel = wrapper.get('section.theme-panel');
    expect(panel.classes()).toEqual(['theme-panel', 'theme-panel--light']);
    expect(panelStyle(wrapper).backgroundColor).toBe('rgb(236, 253, 245)');
  });

  it('paints the label and the action button with the accent color', async () => {
    const wrapper = mount(App);
    expect(wrapper.get('.eyebrow').element.style.color).toBe('rgb(66, 184, 131)');
    expect(wrapper.get('.cta').element.style.backgroundColor).toBe('rgb(66, 184, 131)');

    await clickButton(wrapper, 'Тёмная');

    expect(wrapper.get('.eyebrow').element.style.color).toBe('rgb(109, 217, 171)');
    expect(wrapper.get('.cta').element.style.backgroundColor).toBe('rgb(109, 217, 171)');
  });

  it('follows any accent color written to themePanel', async () => {
    const wrapper = mount(App);

    wrapper.vm.themePanel.accentColor = '#e2be5c';
    await wrapper.vm.$nextTick();

    expect(panelStyle(wrapper).borderColor).toBe('rgb(226, 190, 92)');
    expect(wrapper.get('.cta').element.style.backgroundColor).toBe('rgb(226, 190, 92)');
    expect(wrapper.get('.cta').text()).toBe('Применить тему');
  });

  it('builds the mode class from any mode in themePanel', async () => {
    const wrapper = mount(App);

    wrapper.vm.themePanel.mode = 'contrast';
    await wrapper.vm.$nextTick();

    expect(wrapper.get('section.theme-panel').classes()).toEqual(['theme-panel', 'theme-panel--contrast']);
    expect(wrapper.get('.eyebrow').text()).toBe('contrast mode');
  });
});
