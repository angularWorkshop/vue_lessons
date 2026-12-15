import { beforeEach, describe, expect, it } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { setLatency, setMode } from '../../src/api.js';

describe('fetch screen states', () => {
  beforeEach(() => {
    setMode('success');
    setLatency(0);
  });

  it('shows Loading... while the request is pending', () => {
    const wrapper = mount(App);
    expect(wrapper.text()).toContain('Loading...');
    expect(wrapper.findAll('li')).toHaveLength(0);
  });

  it('renders the lessons after a successful response and hides the loader', async () => {
    const wrapper = mount(App);
    await flushPromises();
    const titles = wrapper.findAll('li').map((li) => li.text());
    expect(titles).toEqual(['Vue Intro', 'Router Lab']);
    expect(wrapper.text()).not.toContain('Loading...');
    expect(wrapper.text()).not.toContain('Nothing found');
  });

  it('shows Nothing found for an empty list', async () => {
    setMode('empty');
    const wrapper = mount(App);
    await flushPromises();
    expect(wrapper.text()).toContain('Nothing found');
    expect(wrapper.text()).not.toContain('Loading...');
    expect(wrapper.find('ul').exists()).toBe(false);
  });

  it('shows the error message when the request fails', async () => {
    setMode('error');
    const wrapper = mount(App);
    await flushPromises();
    expect(wrapper.text()).toContain('Error: network');
    expect(wrapper.text()).not.toContain('Loading...');
    expect(wrapper.text()).not.toContain('Nothing found');
  });

  it('offers a Retry button only in the error state', async () => {
    setMode('error');
    const failed = mount(App);
    await flushPromises();
    expect(failed.get('button').text()).toBe('Retry');

    setMode('success');
    const loaded = mount(App);
    await flushPromises();
    expect(loaded.find('button').exists()).toBe(false);
  });

  it('shows Loading... again and clears the error after Retry', async () => {
    setMode('error');
    const wrapper = mount(App);
    await flushPromises();

    setMode('success');
    setLatency(20);
    await wrapper.get('button').trigger('click');
    expect(wrapper.text()).toContain('Loading...');
    expect(wrapper.text()).not.toContain('Error: network');

    await new Promise((resolve) => setTimeout(resolve, 30));
    await flushPromises();
    expect(wrapper.findAll('li')).toHaveLength(2);
    expect(wrapper.find('button').exists()).toBe(false);
  });

  it('keeps a single error message when Retry fails again', async () => {
    setMode('error');
    const wrapper = mount(App);
    await flushPromises();
    await wrapper.get('button').trigger('click');
    await flushPromises();
    expect(wrapper.text().match(/Error: network/g)).toHaveLength(1);
    expect(wrapper.get('button').text()).toBe('Retry');
  });
});
