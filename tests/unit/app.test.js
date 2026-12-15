import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const currentDir = dirname(fileURLToPath(import.meta.url));
const appPath = resolve(currentDir, '../../src/App.vue');

const buttons = (wrapper, text) => wrapper.findAll('button').filter(button => button.text() === text);
const checkout = wrapper => buttons(wrapper, 'Checkout')[0];

function expectTotals(wrapper, subtotal, discount, total) {
  const text = wrapper.text();
  expect(text).toContain(`Subtotal: ${subtotal}`);
  expect(text).toContain(`Discount: ${discount}`);
  expect(text).toContain(`Total: ${total}`);
}

describe('cart computed totals', () => {
  it('renders the initial subtotal, discount, and total', () => {
    const wrapper = mount(App);
    expectTotals(wrapper, 1000, 200, 800);
    expect(checkout(wrapper).attributes('disabled')).toBeUndefined();
  });

  it('recalculates totals after quantity changes', async () => {
    const wrapper = mount(App);
    await buttons(wrapper, '+')[1].trigger('click');
    expectTotals(wrapper, 1500, 200, 1300);
  });

  it('gives the discount only from a subtotal of 1000', async () => {
    const wrapper = mount(App);
    await buttons(wrapper, '-')[0].trigger('click');
    await buttons(wrapper, '+')[1].trigger('click');
    expectTotals(wrapper, 500, 0, 500);
    await buttons(wrapper, '+')[1].trigger('click');
    expectTotals(wrapper, 1000, 200, 800);
  });

  it('drops the discount when the promo is switched off and returns it when on', async () => {
    const wrapper = mount(App);
    await wrapper.get('.promo').trigger('click');
    expectTotals(wrapper, 1000, 0, 1000);
    await wrapper.get('.promo').trigger('click');
    expectTotals(wrapper, 1000, 200, 800);
  });

  it('disables Checkout for an empty cart', async () => {
    const wrapper = mount(App);
    await buttons(wrapper, '-')[0].trigger('click');
    await buttons(wrapper, '-')[0].trigger('click');
    expectTotals(wrapper, 0, 0, 0);
    expect(checkout(wrapper).attributes('disabled')).toBeDefined();
    await buttons(wrapper, '+')[1].trigger('click');
    expect(checkout(wrapper).attributes('disabled')).toBeUndefined();
  });

  it('follows changes made to the cart state directly', async () => {
    const wrapper = mount(App);
    wrapper.vm.cart.items[1].quantity = 2;
    await nextTick();
    expectTotals(wrapper, 2000, 200, 1800);
    wrapper.vm.cart.items.push({ id: 'c3', title: 'Router Lab', price: 300, quantity: 1 });
    await nextTick();
    expectTotals(wrapper, 2300, 200, 2100);
  });

  it('starts every screen from the seed values', async () => {
    const first = mount(App);
    await buttons(first, '+')[0].trigger('click');
    const second = mount(App);
    expectTotals(second, 1000, 200, 800);
  });

  it('keeps the derived values in computed', () => {
    expect(readFileSync(appPath, 'utf8')).toContain('computed(');
  });
});
