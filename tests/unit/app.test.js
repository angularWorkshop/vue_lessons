import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const rows = (wrapper) => wrapper.findAll('li.comment');
const rowTexts = (wrapper) => wrapper.findAll('.comment-text').map((item) => item.text());
const rowWith = (wrapper, text) => rows(wrapper).find((row) => row.text().includes(text));

describe('comments list keys', () => {
  it('shows one row per published comment on load', () => {
    const wrapper = mount(App);

    expect(rowTexts(wrapper)).toEqual(['Анна — Отличный старт', 'Ира — Полезный пример']);
    expect(wrapper.text()).toContain('Фильтр: published');
    expect(wrapper.text()).not.toContain('Комментариев нет');
  });

  it('shows every comment in order after switching the filter', async () => {
    const wrapper = mount(App);

    await wrapper.get('.filter-toggle').trigger('click');

    expect(rowTexts(wrapper)).toEqual(['Анна — Отличный старт', 'Макс — Жду доработку', 'Ира — Полезный пример']);
    expect(wrapper.text()).toContain('Фильтр: all');
    expect(wrapper.get('.filter-toggle').text()).toBe('Показать опубликованные');
  });

  it('goes back to published comments on the second click', async () => {
    const wrapper = mount(App);

    await wrapper.get('.filter-toggle').trigger('click');
    await wrapper.get('.filter-toggle').trigger('click');

    expect(rowTexts(wrapper)).toEqual(['Анна — Отличный старт', 'Ира — Полезный пример']);
    expect(wrapper.text()).toContain('Фильтр: published');
  });

  it('removes only the comment whose Удалить was clicked', async () => {
    const wrapper = mount(App);

    await rowWith(wrapper, 'Ира').get('.remove').trigger('click');
    expect(rowTexts(wrapper)).toEqual(['Анна — Отличный старт']);

    await wrapper.get('.filter-toggle').trigger('click');
    expect(rowTexts(wrapper)).toEqual(['Анна — Отличный старт', 'Макс — Жду доработку']);
  });

  it('shows Комментариев нет instead of the list when nothing is visible', async () => {
    const wrapper = mount(App);

    await rowWith(wrapper, 'Анна').get('.remove').trigger('click');
    await rowWith(wrapper, 'Ира').get('.remove').trigger('click');

    expect(wrapper.find('ul').exists()).toBe(false);
    expect(wrapper.get('.empty').text()).toBe('Комментариев нет');
  });

  it('adds a row when a comment is added to the state', async () => {
    const wrapper = mount(App);

    wrapper.vm.board.comments.push({ id: 'c4', author: 'Олег', text: 'Спасибо', status: 'published' });
    await nextTick();

    expect(rowTexts(wrapper)).toEqual(['Анна — Отличный старт', 'Ира — Полезный пример', 'Олег — Спасибо']);
  });

  it('keeps the same row element for a comment when the filter changes', async () => {
    const wrapper = mount(App);
    const before = rowWith(wrapper, 'Ира').element;

    await wrapper.get('.filter-toggle').trigger('click');

    expect(rowWith(wrapper, 'Ира').element).toBe(before);
  });
});
