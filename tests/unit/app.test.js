import { beforeEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { resetWidgetStats, widgetStats } from '../../src/widget-sdk.js';

beforeEach(() => {
  resetWidgetStats();
});

describe('external widget bridge', () => {
  it('creates one widget with the starting label', () => {
    const wrapper = mount(App);
    expect(widgetStats.createCount).toBe(1);
    expect(widgetStats.updateCalls).toEqual(['alpha']);
    expect(wrapper.get('.widget').text()).toBe('Widget: alpha');
  });

  it('updates the widget after Rename', async () => {
    const wrapper = mount(App);
    await wrapper.get('.rename').trigger('click');
    expect(widgetStats.updateCalls).toEqual(['alpha', 'beta']);
    expect(wrapper.get('.widget').text()).toBe('Widget: beta');
  });

  it('passes every typed label to the same widget', async () => {
    const wrapper = mount(App);
    await wrapper.get('.label-input').setValue('gamma');
    await wrapper.get('.label-input').setValue('delta');
    expect(widgetStats.createCount).toBe(1);
    expect(widgetStats.updateCalls).toEqual(['alpha', 'gamma', 'delta']);
    expect(wrapper.get('.widget').text()).toBe('Widget: delta');
  });

  it('does not call update when the label stays the same', async () => {
    const wrapper = mount(App);
    await wrapper.get('.rename').trigger('click');
    await wrapper.get('.rename').trigger('click');
    expect(widgetStats.updateCalls).toEqual(['alpha', 'beta']);
  });

  it('destroys the widget on unmount', () => {
    const wrapper = mount(App);
    wrapper.unmount();
    expect(widgetStats.destroyCount).toBe(1);
  });

  it('gives each screen its own widget and destroys only its own', async () => {
    const first = mount(App);
    const second = mount(App);
    expect(widgetStats.createCount).toBe(2);
    first.unmount();
    expect(widgetStats.destroyCount).toBe(1);
    await second.get('.rename').trigger('click');
    expect(second.get('.widget').text()).toBe('Widget: beta');
    second.unmount();
    expect(widgetStats.destroyCount).toBe(2);
  });
});
