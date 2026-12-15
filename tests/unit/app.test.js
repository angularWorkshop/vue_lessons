import { afterEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const LOADING = 'Загрузка...';
const EMPTY = 'Нет заказов';
const ERROR = 'Не удалось загрузить данные';

async function showMode(wrapper, label) {
  const button = wrapper.findAll('.toolbar button').find((item) => item.text() === label);
  await button.trigger('click');
}

let attached;

afterEach(() => {
  attached?.unmount();
  attached = undefined;
});

describe('orders screen states', () => {
  it('shows only the loading message on load', () => {
    const wrapper = mount(App);

    expect(wrapper.text()).toContain(LOADING);
    expect(wrapper.text()).not.toContain(EMPTY);
    expect(wrapper.text()).not.toContain(ERROR);
    expect(wrapper.find('ul').exists()).toBe(false);
  });

  it('shows the order list in the success state', async () => {
    const wrapper = mount(App);

    await showMode(wrapper, 'Success');

    expect(wrapper.findAll('li').map((item) => item.text())).toEqual(['Angular Intensive', 'Vue Practice Sprint']);
    expect(wrapper.text()).not.toContain(LOADING);
  });

  it('shows only the empty message in the empty state', async () => {
    const wrapper = mount(App);

    await showMode(wrapper, 'Empty');

    expect(wrapper.text()).toContain(EMPTY);
    expect(wrapper.text()).not.toContain(LOADING);
    expect(wrapper.text()).not.toContain(ERROR);
    expect(wrapper.find('ul').exists()).toBe(false);
  });

  it('shows only the error message in the error state', async () => {
    const wrapper = mount(App);

    await showMode(wrapper, 'Error');

    expect(wrapper.text()).toContain(ERROR);
    expect(wrapper.text()).not.toContain(LOADING);
    expect(wrapper.text()).not.toContain(EMPTY);
    expect(wrapper.find('ul').exists()).toBe(false);
  });

  it('removes the order list from the page when leaving success', async () => {
    const wrapper = mount(App);

    await showMode(wrapper, 'Success');
    await showMode(wrapper, 'Loading');

    expect(wrapper.find('ul').exists()).toBe(false);
    expect(wrapper.text()).not.toContain('Angular Intensive');
    expect(wrapper.text()).toContain(LOADING);
  });

  it('hides the help panel with Help and keeps it in the page', async () => {
    const wrapper = mount(App, { attachTo: document.body });
    attached = wrapper;
    const panel = () => wrapper.find('.help-panel');

    expect(panel().isVisible()).toBe(true);

    await wrapper.get('.help-toggle').trigger('click');
    expect(panel().exists()).toBe(true);
    expect(panel().isVisible()).toBe(false);

    await wrapper.get('.help-toggle').trigger('click');
    expect(panel().isVisible()).toBe(true);
  });

  it('keeps the help panel state while the mode changes', async () => {
    const wrapper = mount(App, { attachTo: document.body });
    attached = wrapper;

    await wrapper.get('.help-toggle').trigger('click');
    await showMode(wrapper, 'Success');
    await showMode(wrapper, 'Error');

    expect(wrapper.find('.help-panel').exists()).toBe(true);
    expect(wrapper.find('.help-panel').isVisible()).toBe(false);
  });
});
