import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import SearchBox from '../../src/components/SearchBox.vue';

const titles = wrapper => wrapper.findAll('li').map(item => item.text());

afterEach(() => {
  vi.restoreAllMocks();
});

describe('search box v-model contract', () => {
  it('shows the modelValue prop inside the input', async () => {
    const box = mount(SearchBox, { props: { modelValue: 'pinia' } });
    expect(box.get('input').element.value).toBe('pinia');
    await box.setProps({ modelValue: 'router' });
    expect(box.get('input').element.value).toBe('router');
  });

  it('emits update:modelValue with the typed text', async () => {
    const box = mount(SearchBox, { props: { modelValue: '' } });
    await box.get('input').setValue('ref');
    await box.get('input').setValue('reactive');
    expect(box.emitted('update:modelValue')).toEqual([['ref'], ['reactive']]);
  });

  it('does not change its own prop while typing', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const box = mount(SearchBox, { props: { modelValue: 'vue' } });
    await box.get('input').setValue('vue router');
    expect(box.props('modelValue')).toBe('vue');
    expect(warn).not.toHaveBeenCalled();
  });

  it('filters the lessons in the parent when the user types', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('watch');
    expect(titles(wrapper)).toEqual(['Watcher Pitfalls']);
    expect(wrapper.findComponent(SearchBox).props('modelValue')).toBe('watch');
  });

  it('ignores letter case in the query', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('COMPUTED');
    expect(titles(wrapper)).toEqual(['Computed Basics']);
  });

  it('brings the full list back when the input is cleared', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('vue');
    expect(titles(wrapper)).toEqual(['Vue Intro']);
    await wrapper.get('input').setValue('');
    expect(titles(wrapper)).toEqual(['Vue Intro', 'Computed Basics', 'Watcher Pitfalls']);
  });

  it('shows a query set by the parent inside the input', async () => {
    const wrapper = mount(App);
    wrapper.vm.screen.query = 'basics';
    await nextTick();
    expect(wrapper.get('input').element.value).toBe('basics');
    expect(titles(wrapper)).toEqual(['Computed Basics']);
  });
});
