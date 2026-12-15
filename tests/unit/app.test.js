import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const currentDir = dirname(fileURLToPath(import.meta.url));
const appPath = resolve(currentDir, '../../src/App.vue');

function expectSummary(wrapper, items, total, label) {
  const lines = wrapper.findAll('p').map(p => p.text());
  expect(lines).toEqual([`Items: ${items}`, `Total: ${total}`, label]);
}

describe('derived state drift', () => {
  it('renders the initial derived values', () => {
    expectSummary(mount(App), 1, 700, 'Checkout (1 item)');
  });

  it('updates count, total and label after adding the second item', async () => {
    const wrapper = mount(App);
    await wrapper.get('.add-second').trigger('click');
    expectSummary(wrapper, 2, 1100, 'Checkout (2 items)');
  });

  it('updates count, total and label after removing the first item', async () => {
    const wrapper = mount(App);
    await wrapper.get('.remove-first').trigger('click');
    expectSummary(wrapper, 0, 0, 'Checkout (0 items)');
  });

  it('stays consistent after mixed actions', async () => {
    const wrapper = mount(App);
    await wrapper.get('.add-second').trigger('click');
    await wrapper.get('.remove-first').trigger('click');
    expectSummary(wrapper, 1, 400, 'Checkout (1 item)');
    await wrapper.get('.add-second').trigger('click');
    expectSummary(wrapper, 2, 800, 'Checkout (2 items)');
  });

  it('never counts below zero', async () => {
    const wrapper = mount(App);
    await wrapper.get('.remove-first').trigger('click');
    await wrapper.get('.remove-first').trigger('click');
    expectSummary(wrapper, 0, 0, 'Checkout (0 items)');
  });

  it('follows a price change made directly in the cart', async () => {
    const wrapper = mount(App);
    wrapper.vm.cart.items[0].price = 900;
    await nextTick();
    expectSummary(wrapper, 1, 900, 'Checkout (1 item)');
  });

  it('starts every screen from the seed', async () => {
    const first = mount(App);
    await first.get('.add-second').trigger('click');
    expectSummary(mount(App), 1, 700, 'Checkout (1 item)');
  });

  it('keeps no hand-written summary copy', () => {
    const source = readFileSync(appPath, 'utf8');
    expect(source).toContain('computed(');
    expect(source).not.toContain('summary');
  });
});
