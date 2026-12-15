import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const buttons = (wrapper) => wrapper.findAll('.actions button');

describe('App.vue', () => {
  it('shows three buttons in order: Запустить, Проверить, Сбросить', () => {
    const wrapper = mount(App);
    expect(buttons(wrapper).map((button) => button.text())).toEqual(['Запустить', 'Проверить', 'Сбросить']);
    expect(wrapper.text()).toContain('Статус: idle');
    expect(wrapper.text()).toContain('Кликов: 0');
    expect(wrapper.text()).toContain('Последнее действие: none');
  });

  it('activates the panel on Запустить', async () => {
    const wrapper = mount(App);

    await buttons(wrapper)[0].trigger('click');

    expect(wrapper.text()).toContain('Статус: active');
    expect(wrapper.text()).toContain('Кликов: 1');
    expect(wrapper.text()).toContain('Последнее действие: primary');
  });

  it('counts every click on Запустить', async () => {
    const wrapper = mount(App);

    await buttons(wrapper)[0].trigger('click');
    await buttons(wrapper)[0].trigger('click');
    await buttons(wrapper)[0].trigger('click');

    expect(wrapper.text()).toContain('Кликов: 3');
  });

  it('sends the panel to review on Проверить without counting it', async () => {
    const wrapper = mount(App);

    await buttons(wrapper)[0].trigger('click');
    await buttons(wrapper)[1].trigger('click');

    expect(wrapper.text()).toContain('Статус: review');
    expect(wrapper.text()).toContain('Последнее действие: secondary');
    expect(wrapper.text()).toContain('Кликов: 1');
  });

  it('goes back to active after review', async () => {
    const wrapper = mount(App);

    await buttons(wrapper)[1].trigger('click');
    await buttons(wrapper)[0].trigger('click');

    expect(wrapper.text()).toContain('Статус: active');
    expect(wrapper.text()).toContain('Последнее действие: primary');
    expect(wrapper.text()).toContain('Кликов: 1');
  });

  it('resets status, counter and last action on Сбросить', async () => {
    const wrapper = mount(App);

    await buttons(wrapper)[0].trigger('click');
    await buttons(wrapper)[0].trigger('click');
    await buttons(wrapper)[1].trigger('click');
    await buttons(wrapper)[2].trigger('click');

    expect(wrapper.text()).toContain('Статус: idle');
    expect(wrapper.text()).toContain('Кликов: 0');
    expect(wrapper.text()).toContain('Последнее действие: none');

    await buttons(wrapper)[0].trigger('click');
    expect(wrapper.text()).toContain('Кликов: 1');
  });
});
