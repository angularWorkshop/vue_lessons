import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const clickButton = async (wrapper, label) => {
  const button = wrapper.findAll('button').find((item) => item.text() === label);
  expect(button, `button "${label}"`).toBeDefined();
  await button.trigger('click');
};

describe('App.vue', () => {
  it('shows the next quantity and total after a click on +', async () => {
    const wrapper = mount(App);
    expect(wrapper.text()).toContain('Количество: 2');
    expect(wrapper.text()).toContain('Итог: 4080 ₽');

    await clickButton(wrapper, '+');

    expect(wrapper.text()).toContain('Количество: 3');
    expect(wrapper.text()).toContain('Итог: 6120 ₽');
  });

  it('follows every click, not only the first one', async () => {
    const wrapper = mount(App);

    await clickButton(wrapper, '+');
    await clickButton(wrapper, '+');
    await clickButton(wrapper, '−');

    expect(wrapper.text()).toContain('Количество: 3');
    expect(wrapper.text()).toContain('Итог: 6120 ₽');
  });

  it('lowers the quantity on − and never goes below 1', async () => {
    const wrapper = mount(App);

    await clickButton(wrapper, '−');
    expect(wrapper.text()).toContain('Количество: 1');
    expect(wrapper.text()).toContain('Итог: 2040 ₽');

    await clickButton(wrapper, '−');
    expect(wrapper.text()).toContain('Количество: 1');
    expect(wrapper.text()).not.toContain('Количество: 0');
  });

  it('switches the stock line from yes to no and back', async () => {
    const wrapper = mount(App);
    expect(wrapper.text()).toContain('В наличии: да');

    await clickButton(wrapper, 'Сменить наличие');
    expect(wrapper.text()).toContain('В наличии: нет');

    await clickButton(wrapper, 'Сменить наличие');
    expect(wrapper.text()).toContain('В наличии: да');
  });

  it('recalculates the total when the price in productState changes', async () => {
    const wrapper = mount(App);
    expect(wrapper.text()).toContain('Цена: 2400 ₽');

    wrapper.vm.productState.basePrice = 1000;
    await wrapper.vm.$nextTick();

    expect(wrapper.text()).toContain('Цена: 1000 ₽');
    expect(wrapper.text()).toContain('Итог: 1700 ₽');
  });

  it('keeps the product texts while the numbers change', async () => {
    const wrapper = mount(App);

    await clickButton(wrapper, '+');

    expect(wrapper.get('.badge').text()).toBe('Workshop Edition');
    expect(wrapper.get('h1').text()).toBe('Vue Handbook');
    expect(wrapper.text()).toContain('Скидка: 15%');
    expect(wrapper.text()).toContain('Количество: 3');
  });

  it('gives every card its own quantity', async () => {
    const first = mount(App);
    const second = mount(App);

    await clickButton(first, '+');

    expect(first.text()).toContain('Количество: 3');
    expect(second.text()).toContain('Количество: 2');
  });
});
