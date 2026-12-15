import { beforeEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import EditorModal from '../../src/components/EditorModal.vue';
import { editableProducts } from '../../src/editable-products.js';

const initialProducts = editableProducts.map(product => ({ ...product }));

beforeEach(() => {
  editableProducts.splice(0, editableProducts.length, ...initialProducts.map(product => ({ ...product })));
});

const button = (wrapper, text, index = 0) => wrapper.findAll('button').filter(b => b.text() === text)[index];
const cards = wrapper => wrapper.findAll('.card').map(card => `${card.get('h2').text()} | ${card.get('p').text()}`);

async function openFirst(wrapper) {
  await button(wrapper, 'Edit', 0).trigger('click');
  return wrapper.findAll('.modal input');
}

describe('product editor modal', () => {
  it('shows the products and no modal after loading', () => {
    const wrapper = mount(App);
    expect(cards(wrapper)).toEqual(['Vue Intro | 1290 ₽', 'Router Lab | 1490 ₽']);
    expect(wrapper.find('.modal').exists()).toBe(false);
  });

  it('opens the modal with the values of the chosen product', async () => {
    const wrapper = mount(App);
    await button(wrapper, 'Edit', 1).trigger('click');
    const inputs = wrapper.findAll('.modal input');
    expect(inputs[0].element.value).toBe('Router Lab');
    expect(inputs[1].element.value).toBe('1490');
  });

  it('does not change the main list before save', async () => {
    const wrapper = mount(App);
    const inputs = await openFirst(wrapper);
    await inputs[0].setValue('Vue Intro Reloaded');
    await inputs[1].setValue('1390');
    expect(cards(wrapper)).toEqual(['Vue Intro | 1290 ₽', 'Router Lab | 1490 ₽']);
  });

  it('applies the edited values on save and closes the modal', async () => {
    const wrapper = mount(App);
    const inputs = await openFirst(wrapper);
    await inputs[0].setValue('Vue Intro Reloaded');
    await inputs[1].setValue('1390');
    await button(wrapper, 'Save').trigger('click');
    expect(cards(wrapper)).toEqual(['Vue Intro Reloaded | 1390 ₽', 'Router Lab | 1490 ₽']);
    expect(wrapper.find('.modal').exists()).toBe(false);
  });

  it('throws the draft away on Close', async () => {
    const wrapper = mount(App);
    const inputs = await openFirst(wrapper);
    await inputs[0].setValue('Draft title');
    await button(wrapper, 'Close').trigger('click');
    expect(wrapper.find('.modal').exists()).toBe(false);
    expect(cards(wrapper)).toEqual(['Vue Intro | 1290 ₽', 'Router Lab | 1490 ₽']);
  });

  it('starts a fresh draft when the modal is opened again', async () => {
    const wrapper = mount(App);
    let inputs = await openFirst(wrapper);
    await inputs[0].setValue('Draft title');
    await button(wrapper, 'Close').trigger('click');
    inputs = await openFirst(wrapper);
    expect(inputs[0].element.value).toBe('Vue Intro');
  });

  it('saves only the product that was edited', async () => {
    const wrapper = mount(App);
    await button(wrapper, 'Edit', 1).trigger('click');
    await wrapper.findAll('.modal input')[0].setValue('Router Deep Dive');
    await button(wrapper, 'Save').trigger('click');
    expect(cards(wrapper)).toEqual(['Vue Intro | 1290 ₽', 'Router Deep Dive | 1490 ₽']);
    expect(wrapper.find('.modal').exists()).toBe(false);
  });

  it('emits save with a new object and leaves the product prop untouched', async () => {
    const product = { id: 'p9', title: 'Pinia Board', price: 990 };
    const modal = mount(EditorModal, { props: { product } });
    const inputs = modal.findAll('input');
    await inputs[0].setValue('Pinia Board 2');
    await inputs[1].setValue('1090');
    await button(modal, 'Save').trigger('click');
    expect(modal.emitted('save')).toEqual([[{ id: 'p9', title: 'Pinia Board 2', price: 1090 }]]);
    expect(product).toEqual({ id: 'p9', title: 'Pinia Board', price: 990 });
  });

  it('emits close without save on Close', async () => {
    const modal = mount(EditorModal, { props: { product: { id: 'p9', title: 'Pinia Board', price: 990 } } });
    await button(modal, 'Close').trigger('click');
    expect(modal.emitted('close')).toHaveLength(1);
    expect(modal.emitted('save')).toBeUndefined();
  });
});
