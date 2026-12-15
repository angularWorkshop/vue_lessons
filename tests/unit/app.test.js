import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const openWithEnter = async (wrapper) => {
  await wrapper.get('input').trigger('keyup', { key: 'Enter' });
};

describe('App.vue', () => {
  it('opens the dropdown on Enter', async () => {
    const wrapper = mount(App);
    expect(wrapper.find('.dropdown').exists()).toBe(false);

    await openWithEnter(wrapper);

    expect(wrapper.find('.dropdown').exists()).toBe(true);
    expect(wrapper.text()).toContain('Статус: open');
    expect(wrapper.text()).toContain('Выбор: Ничего не выбрано');
  });

  it('stays closed on other keys', async () => {
    const wrapper = mount(App);

    await wrapper.get('input').trigger('keyup', { key: 'a' });
    await wrapper.get('input').trigger('keyup', { key: 'ArrowDown' });

    expect(wrapper.find('.dropdown').exists()).toBe(false);
  });

  it('closes the dropdown on Escape', async () => {
    const wrapper = mount(App);
    await openWithEnter(wrapper);

    await wrapper.get('input').trigger('keyup', { key: 'Escape' });

    expect(wrapper.find('.dropdown').exists()).toBe(false);
  });

  it('keeps the dropdown open when Выбрать is clicked', async () => {
    const wrapper = mount(App);
    await openWithEnter(wrapper);

    await wrapper.get('.dropdown button').trigger('click');

    expect(wrapper.find('.dropdown').exists()).toBe(true);
    expect(wrapper.text()).toContain('Выбор: Vue Fundamentals');
    expect(wrapper.text()).toContain('Статус: selected');
  });

  it('closes the dropdown on a click elsewhere in the shell', async () => {
    const wrapper = mount(App);
    await openWithEnter(wrapper);

    await wrapper.get('h1').trigger('click');

    expect(wrapper.find('.dropdown').exists()).toBe(false);
  });

  it('submits the form without reloading the page', async () => {
    const wrapper = mount(App);
    await openWithEnter(wrapper);

    const event = new Event('submit', { bubbles: true, cancelable: true });
    wrapper.get('form').element.dispatchEvent(event);
    await wrapper.vm.$nextTick();

    expect(event.defaultPrevented).toBe(true);
    expect(wrapper.text()).toContain('Статус: submitted');
  });
});
