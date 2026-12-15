import { describe, expect, it } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import App from '../../src/App.vue';

function tab(wrapper, label) {
  return wrapper.findAll('.tab').find((button) => button.text() === label);
}

async function open(wrapper, label) {
  await tab(wrapper, label).trigger('click');
}

describe('tabs with KeepAlive', () => {
  it('switches panels and marks the active tab', async () => {
    const wrapper = mount(App);
    expect(wrapper.findAll('.tab').map((button) => button.text())).toEqual(['Notes', 'Checklist', 'Summary']);
    expect(tab(wrapper, 'Notes').classes()).toContain('active');
    expect(wrapper.find('.notes-panel').exists()).toBe(true);

    await open(wrapper, 'Checklist');
    expect(tab(wrapper, 'Checklist').attributes('aria-selected')).toBe('true');
    expect(tab(wrapper, 'Notes').classes()).not.toContain('active');
    expect(wrapper.find('.checklist-panel').exists()).toBe(true);
    expect(wrapper.find('.notes-panel').exists()).toBe(false);
  });

  it('keeps the notes draft after visiting another tab', async () => {
    const wrapper = mount(App);
    await wrapper.get('.draft').setValue('Call the printer');
    await open(wrapper, 'Summary');
    await open(wrapper, 'Notes');
    expect(wrapper.get('.draft').element.value).toBe('Call the printer');
  });

  it('keeps checklist ticks after visiting another tab', async () => {
    const wrapper = mount(App);
    await open(wrapper, 'Checklist');
    await wrapper.findAll('.item input')[1].setValue(true);
    expect(wrapper.get('.done-count').text()).toBe('1 / 3 done');

    await open(wrapper, 'Notes');
    await open(wrapper, 'Checklist');
    expect(wrapper.findAll('.item input')[1].element.checked).toBe(true);
    expect(wrapper.get('.done-count').text()).toBe('1 / 3 done');
  });

  it('opens Summary collapsed every time while other panels keep their state', async () => {
    const wrapper = mount(App);
    await wrapper.get('.draft').setValue('Keep me');
    await open(wrapper, 'Summary');
    await wrapper.get('.toggle-details').trigger('click');
    expect(wrapper.get('.details').text()).toBe('Three steps before the article goes out.');

    await open(wrapper, 'Notes');
    expect(wrapper.get('.draft').element.value).toBe('Keep me');
    await open(wrapper, 'Summary');
    expect(wrapper.find('.details').exists()).toBe(false);
    expect(wrapper.get('.toggle-details').text()).toBe('Show details');
  });

  it('counts every time the notes panel is shown again', async () => {
    const wrapper = mount(App);
    await flushPromises();
    expect(wrapper.get('.visits').text()).toBe('Visits: 1');
    await open(wrapper, 'Checklist');
    await open(wrapper, 'Notes');
    expect(wrapper.get('.visits').text()).toBe('Visits: 2');
    await open(wrapper, 'Summary');
    await open(wrapper, 'Notes');
    expect(wrapper.get('.visits').text()).toBe('Visits: 3');
  });

  it('does not count a visit when the active tab is clicked again', async () => {
    const wrapper = mount(App);
    await wrapper.get('.draft').setValue('Same tab');
    await open(wrapper, 'Notes');
    await open(wrapper, 'Notes');
    await flushPromises();
    expect(wrapper.get('.visits').text()).toBe('Visits: 1');
    expect(wrapper.get('.draft').element.value).toBe('Same tab');
  });
});
