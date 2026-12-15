import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { resetSearchCalls, searchCalls } from '../../src/api.js';

describe('debounced live search', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    resetSearchCalls();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('waits 300 ms after the last keystroke before calling the API', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('vue');
    await vi.advanceTimersByTimeAsync(299);
    expect(searchCalls).toHaveLength(0);
    await vi.advanceTimersByTimeAsync(1);
    expect(searchCalls).toEqual(['vue']);
  });

  it('sends one request with the last value after quick typing', async () => {
    const wrapper = mount(App);
    const input = wrapper.get('input');
    await input.setValue('v');
    await vi.advanceTimersByTimeAsync(100);
    await input.setValue('vu');
    await vi.advanceTimersByTimeAsync(100);
    await input.setValue('vue');
    await vi.advanceTimersByTimeAsync(300);
    expect(searchCalls).toEqual(['vue']);
  });

  it('sends a new request after each pause', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('vue');
    await vi.advanceTimersByTimeAsync(300);
    await wrapper.get('input').setValue('vue router');
    await vi.advanceTimersByTimeAsync(300);
    expect(searchCalls).toEqual(['vue', 'vue router']);
  });

  it('shows the results only after the pause', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('pinia');
    expect(wrapper.findAll('li')).toHaveLength(0);
    await vi.advanceTimersByTimeAsync(300);
    expect(wrapper.findAll('li').map((li) => li.text())).toEqual(['Result for pinia']);
  });

  it('sends the query without surrounding spaces', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('  vue  ');
    await vi.advanceTimersByTimeAsync(300);
    expect(searchCalls).toEqual(['vue']);
  });

  it('sends nothing for a space-only query', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('   ');
    await vi.advanceTimersByTimeAsync(1000);
    expect(searchCalls).toHaveLength(0);
  });

  it('clears the results and cancels the pending request when the field is emptied', async () => {
    const wrapper = mount(App);
    const input = wrapper.get('input');
    await input.setValue('vue');
    await vi.advanceTimersByTimeAsync(300);
    expect(wrapper.findAll('li')).toHaveLength(1);

    await input.setValue('vue r');
    await input.setValue('');
    expect(wrapper.findAll('li')).toHaveLength(0);
    await vi.advanceTimersByTimeAsync(1000);
    expect(searchCalls).toEqual(['vue']);
    expect(wrapper.findAll('li')).toHaveLength(0);
  });

  it('does not call the API after the screen unmounts', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('vue');
    wrapper.unmount();
    await vi.advanceTimersByTimeAsync(1000);
    expect(searchCalls).toHaveLength(0);
  });
});
