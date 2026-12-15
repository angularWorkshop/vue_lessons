import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

async function press(wrapper, label) {
  const button = wrapper.findAll('.toolbar button').find((item) => item.text() === label);
  await button.trigger('click');
}

const frame = (wrapper) => wrapper.find('.modal-frame');
const isHidden = (wrapper) => frame(wrapper).element.style.display === 'none';

describe('modal conditions', () => {
  it('keeps the closed frame in the page but hidden', () => {
    const wrapper = mount(App);

    expect(frame(wrapper).exists()).toBe(true);
    expect(isHidden(wrapper)).toBe(true);
  });

  it('opens and closes the frame with Open and Close', async () => {
    const wrapper = mount(App);

    await press(wrapper, 'Open');
    expect(isHidden(wrapper)).toBe(false);
    expect(wrapper.get('.modal-card').text()).toContain('Lesson Editor');

    await press(wrapper, 'Close');
    expect(frame(wrapper).exists()).toBe(true);
    expect(isHidden(wrapper)).toBe(true);
  });

  it('keeps the reviewer note after closing and opening again', async () => {
    const wrapper = mount(App);

    await press(wrapper, 'Open');
    await wrapper.get('.modal-note textarea').setValue('Check the intro');
    await press(wrapper, 'Close');
    await press(wrapper, 'Open');

    expect(wrapper.get('.modal-note textarea').element.value).toBe('Check the intro');
  });

  it('shows the card and no empty message while there is content', async () => {
    const wrapper = mount(App);

    await press(wrapper, 'Open');

    expect(wrapper.find('.modal-card').exists()).toBe(true);
    expect(wrapper.find('.modal-empty').exists()).toBe(false);
  });

  it('replaces the card with the empty message on Toggle content', async () => {
    const wrapper = mount(App);

    await press(wrapper, 'Open');
    await press(wrapper, 'Toggle content');

    expect(frame(wrapper).exists()).toBe(true);
    expect(wrapper.find('.modal-card').exists()).toBe(false);
    expect(wrapper.get('.modal-empty').text()).toBe('Nothing to review');
  });

  it('brings the card back on the second Toggle content', async () => {
    const wrapper = mount(App);

    await press(wrapper, 'Open');
    await press(wrapper, 'Toggle content');
    await press(wrapper, 'Toggle content');

    expect(wrapper.find('.modal-card').exists()).toBe(true);
    expect(wrapper.find('.modal-empty').exists()).toBe(false);
  });

  it('keeps the reviewer note when the content is toggled', async () => {
    const wrapper = mount(App);

    await press(wrapper, 'Open');
    await wrapper.get('.modal-note textarea').setValue('Needs a summary');
    await press(wrapper, 'Toggle content');

    expect(wrapper.get('.modal-note textarea').element.value).toBe('Needs a summary');
  });
});
