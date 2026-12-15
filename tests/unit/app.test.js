import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { courseItems, mentorItems } from '../../src/directory-seed.js';
import { useDirectoryFilter } from '../../src/useDirectoryFilter.js';

const titles = filter => filter.visibleItems.value.map(item => item.title);
const listOf = section => section.findAll('li').map(li => li.text());

describe('shared composable usage', () => {
  it('shows every item while the query is empty', () => {
    expect(titles(useDirectoryFilter(courseItems))).toEqual(['Vue Intro', 'Router Lab', 'Pinia Board']);
  });

  it('filters by title ignoring case and surrounding spaces', () => {
    const filter = useDirectoryFilter(mentorItems);
    filter.updateQuery('  PINIA ');
    expect(filter.query.value).toBe('  PINIA ');
    expect(titles(filter)).toEqual(['Polina Pinia']);
  });

  it('gives every call its own query', () => {
    const first = useDirectoryFilter(courseItems);
    const second = useDirectoryFilter(courseItems);
    first.updateQuery('router');
    expect(second.query.value).toBe('');
    expect(titles(first)).toEqual(['Router Lab']);
    expect(titles(second)).toEqual(['Vue Intro', 'Router Lab', 'Pinia Board']);
  });

  it('shows courses and mentors in their own sections after loading', () => {
    const sections = mount(App).findAll('section');
    expect(listOf(sections[0])).toEqual(['Vue Intro', 'Router Lab', 'Pinia Board']);
    expect(listOf(sections[1])).toEqual(['Anna Vue', 'Roman Router', 'Polina Pinia']);
  });

  it('filters the courses list without touching mentors', async () => {
    const wrapper = mount(App);
    const [coursesInput, mentorsInput] = wrapper.findAll('input');
    await coursesInput.setValue('router');
    const sections = wrapper.findAll('section');
    expect(listOf(sections[0])).toEqual(['Router Lab']);
    expect(listOf(sections[1])).toEqual(['Anna Vue', 'Roman Router', 'Polina Pinia']);
    expect(mentorsInput.element.value).toBe('');
  });

  it('filters the mentors list independently', async () => {
    const wrapper = mount(App);
    const [coursesInput, mentorsInput] = wrapper.findAll('input');
    await mentorsInput.setValue('roman');
    const sections = wrapper.findAll('section');
    expect(listOf(sections[1])).toEqual(['Roman Router']);
    expect(listOf(sections[0])).toEqual(['Vue Intro', 'Router Lab', 'Pinia Board']);
    expect(coursesInput.element.value).toBe('');
  });

  it('starts every screen with empty queries', async () => {
    const first = mount(App);
    await first.findAll('input')[0].setValue('vue');
    const second = mount(App);
    expect(second.findAll('input').map(input => input.element.value)).toEqual(['', '']);
    expect(listOf(second.findAll('section')[0])).toHaveLength(3);
  });
});
