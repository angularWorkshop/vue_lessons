import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

function titles(wrapper) {
  return wrapper.findAll('.task .title').map((title) => title.text());
}

function row(wrapper, title) {
  return wrapper.findAll('.task').find((item) => item.find('.title').exists() && item.get('.title').text() === title);
}

describe('task list after the fix', () => {
  it('shows three tasks and 2 left after loading', () => {
    const wrapper = mount(App);
    expect(titles(wrapper)).toEqual(['Write report', 'Book flights', 'Call bank']);
    expect(wrapper.get('.left').text()).toBe('2 left');
  });

  it('updates the counter when a task is toggled', async () => {
    const wrapper = mount(App);
    await row(wrapper, 'Write report').get('.toggle').trigger('change');
    expect(wrapper.get('.left').text()).toBe('1 left');
    await row(wrapper, 'Book flights').get('.toggle').trigger('change');
    expect(wrapper.get('.left').text()).toBe('2 left');
  });

  it('updates the counter when an active task is removed', async () => {
    const wrapper = mount(App);
    await row(wrapper, 'Call bank').get('.remove').trigger('click');
    expect(titles(wrapper)).toEqual(['Write report', 'Book flights']);
    expect(wrapper.get('.left').text()).toBe('1 left');
  });

  it('removes the clicked task while a filter is on', async () => {
    const wrapper = mount(App);
    await wrapper.get('.filter-active').trigger('click');
    expect(titles(wrapper)).toEqual(['Write report', 'Call bank']);
    await row(wrapper, 'Call bank').get('.remove').trigger('click');
    expect(titles(wrapper)).toEqual(['Write report']);
    await wrapper.get('.filter-all').trigger('click');
    expect(titles(wrapper)).toEqual(['Write report', 'Book flights']);
  });

  it('keeps the filtered list in sync after a toggle and an add', async () => {
    const wrapper = mount(App);
    await wrapper.get('.filter-active').trigger('click');
    await row(wrapper, 'Write report').get('.toggle').trigger('change');
    expect(titles(wrapper)).toEqual(['Call bank']);
    await wrapper.get('.new-task').setValue('Pay rent');
    await wrapper.get('form').trigger('submit');
    expect(titles(wrapper)).toEqual(['Call bank', 'Pay rent']);
  });

  it('keeps the old title when editing is cancelled', async () => {
    const wrapper = mount(App);
    await row(wrapper, 'Call bank').get('.edit').trigger('click');
    await wrapper.get('.edit-input').setValue('Call mom');
    expect(titles(wrapper)).toEqual(['Write report', 'Book flights']);
    await wrapper.get('.cancel').trigger('click');
    expect(titles(wrapper)).toEqual(['Write report', 'Book flights', 'Call bank']);
  });

  it('renames a task on Save', async () => {
    const wrapper = mount(App);
    await row(wrapper, 'Call bank').get('.edit').trigger('click');
    await wrapper.get('.edit-input').setValue('Call mom');
    await wrapper.get('.save').trigger('click');
    expect(titles(wrapper)).toEqual(['Write report', 'Book flights', 'Call mom']);
  });

  it('adds a trimmed task, ignores a blank one and counts it as left', async () => {
    const wrapper = mount(App);
    await wrapper.get('.new-task').setValue('   ');
    await wrapper.get('form').trigger('submit');
    expect(wrapper.findAll('.task')).toHaveLength(3);
    expect(wrapper.get('.left').text()).toBe('2 left');

    await wrapper.get('.new-task').setValue('  Pay rent ');
    await wrapper.get('form').trigger('submit');
    expect(wrapper.findAll('.task').at(-1).get('.title').element.textContent).toBe('Pay rent');
    expect(wrapper.get('.left').text()).toBe('3 left');
  });
});
