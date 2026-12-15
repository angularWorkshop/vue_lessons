import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const rows = (wrapper) => wrapper.findAll('li.task');
const titles = (wrapper) => wrapper.findAll('li.task .title').map((item) => item.text());
const rowOf = (wrapper, title) => rows(wrapper).find((row) => row.get('.title').text() === title);

describe('reorder list identity', () => {
  it('numbers the tasks and blocks moves past the ends', () => {
    const wrapper = mount(App);

    expect(titles(wrapper)).toEqual(['Inbox', 'Review', 'Publish']);
    expect(wrapper.findAll('.position').map((item) => item.text())).toEqual(['1.', '2.', '3.']);
    expect(rowOf(wrapper, 'Inbox').get('.up').attributes('disabled')).toBeDefined();
    expect(rowOf(wrapper, 'Inbox').get('.down').attributes('disabled')).toBeUndefined();
    expect(rowOf(wrapper, 'Publish').get('.down').attributes('disabled')).toBeDefined();
    expect(rowOf(wrapper, 'Review').get('.up').attributes('disabled')).toBeUndefined();
  });

  it('moves the last task to the top', async () => {
    const wrapper = mount(App);

    await wrapper.get('.move-last').trigger('click');

    expect(titles(wrapper)).toEqual(['Publish', 'Inbox', 'Review']);
    expect(wrapper.findAll('.position').map((item) => item.text())).toEqual(['1.', '2.', '3.']);
  });

  it('keeps a typed note with its task after Move last to first', async () => {
    const wrapper = mount(App);

    await rowOf(wrapper, 'Publish').get('.note').setValue('check links');
    await wrapper.get('.move-last').trigger('click');

    expect(titles(wrapper)).toEqual(['Publish', 'Inbox', 'Review']);
    expect(rowOf(wrapper, 'Publish').get('.note').element.value).toBe('check links');
    expect(rowOf(wrapper, 'Review').get('.note').element.value).toBe('');
  });

  it('moves a task one step up with Up', async () => {
    const wrapper = mount(App);

    await rowOf(wrapper, 'Review').get('.up').trigger('click');

    expect(titles(wrapper)).toEqual(['Review', 'Inbox', 'Publish']);
  });

  it('moves a task one step down with Down', async () => {
    const wrapper = mount(App);

    await rowOf(wrapper, 'Inbox').get('.down').trigger('click');

    expect(titles(wrapper)).toEqual(['Review', 'Inbox', 'Publish']);
  });

  it('keeps notes with their tasks after Up and Down', async () => {
    const wrapper = mount(App);

    await rowOf(wrapper, 'Inbox').get('.note').setValue('sort mail');
    await rowOf(wrapper, 'Review').get('.note').setValue('ask Anna');
    await rowOf(wrapper, 'Review').get('.up').trigger('click');

    expect(titles(wrapper)).toEqual(['Review', 'Inbox', 'Publish']);
    expect(rowOf(wrapper, 'Inbox').get('.note').element.value).toBe('sort mail');
    expect(rowOf(wrapper, 'Review').get('.note').element.value).toBe('ask Anna');
  });

  it('updates the blocked buttons after the order changes', async () => {
    const wrapper = mount(App);

    await wrapper.get('.move-last').trigger('click');

    expect(rowOf(wrapper, 'Publish').get('.up').attributes('disabled')).toBeDefined();
    expect(rowOf(wrapper, 'Publish').get('.down').attributes('disabled')).toBeUndefined();
    expect(rowOf(wrapper, 'Review').get('.down').attributes('disabled')).toBeDefined();
  });
});
