import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import SearchBox from '../../src/components/SearchBox.vue';
import ProductList from '../../src/components/ProductList.vue';
import EmptyState from '../../src/components/EmptyState.vue';

const cardTitles = wrapper => wrapper.findAll('.card h2').map(title => title.text());

describe('interactive catalog workspace', () => {
  it('shows the hero and all three products after loading', () => {
    const wrapper = mount(App);
    expect(wrapper.get('h1').text()).toBe('Interactive Catalog Workspace');
    expect(cardTitles(wrapper)).toEqual(['Vue Intro', 'Router Lab', 'Pinia Board']);
    expect(wrapper.findAll('.card p').map(level => level.text())).toEqual(['beginner', 'intermediate', 'intermediate']);
    expect(wrapper.find('.empty-state').exists()).toBe(false);
  });

  it('connects SearchBox to the query with v-model', async () => {
    const wrapper = mount(App);
    const box = wrapper.findComponent(SearchBox);
    expect(box.props('modelValue')).toBe('');
    await wrapper.get('input').setValue('router');
    expect(box.props('modelValue')).toBe('router');
    expect(cardTitles(wrapper)).toEqual(['Router Lab']);
  });

  it('ignores letter case and surrounding spaces in the query', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('PINIA');
    expect(cardTitles(wrapper)).toEqual(['Pinia Board']);
    await wrapper.get('input').setValue('  vue  ');
    expect(cardTitles(wrapper)).toEqual(['Vue Intro']);
  });

  it('replaces the list with the empty state when nothing matches', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('nuxt');
    expect(wrapper.get('.empty-state').text()).toContain('No products match the current search.');
    expect(wrapper.find('.list').exists()).toBe(false);
  });

  it('brings the list back when the query is erased', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('nuxt');
    await wrapper.get('input').setValue('');
    expect(wrapper.find('.empty-state').exists()).toBe(false);
    expect(cardTitles(wrapper)).toEqual(['Vue Intro', 'Router Lab', 'Pinia Board']);
  });

  it('clears the search from the empty state', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('nuxt');
    await wrapper.get('.clear-search').trigger('click');
    expect(wrapper.get('input').element.value).toBe('');
    expect(cardTitles(wrapper)).toEqual(['Vue Intro', 'Router Lab', 'Pinia Board']);
  });

  it('emits clear once per click on Clear search', async () => {
    const empty = mount(EmptyState);
    await empty.get('.clear-search').trigger('click');
    expect(empty.emitted('clear')).toHaveLength(1);
  });

  it('renders ProductList and SearchBox from their props alone', async () => {
    const list = mount(ProductList, {
      props: { products: [{ id: 'x', title: 'Testing Lab', level: 'advanced' }] },
    });
    expect(list.findAll('.card')).toHaveLength(1);
    expect(list.get('.card h2').text()).toBe('Testing Lab');
    expect(list.get('.card p').text()).toBe('advanced');

    const box = mount(SearchBox, { props: { modelValue: 'lab' } });
    expect(box.get('input').element.value).toBe('lab');
    await box.get('input').setValue('labs');
    expect(box.emitted('update:modelValue')).toEqual([['labs']]);
  });
});
