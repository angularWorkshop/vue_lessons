import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const lines = wrapper => wrapper.findAll('p').map(p => p.text());
const resizeHandlers = spy => spy.mock.calls.filter(([type]) => type === 'resize').map(([, handler]) => handler);

describe('interval and listener cleanup', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    Object.defineProperty(window, 'innerWidth', { configurable: true, writable: true, value: 800 });
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('ticks once per second while mounted', async () => {
    const wrapper = mount(App);
    expect(lines(wrapper)[0]).toBe('Ticks: 0');
    vi.advanceTimersByTime(3000);
    await nextTick();
    expect(lines(wrapper)[0]).toBe('Ticks: 3');
  });

  it('reads the viewport on mount and on every resize', async () => {
    const wrapper = mount(App);
    expect(lines(wrapper)[1]).toBe('Viewport: narrow');
    window.innerWidth = 1200;
    window.dispatchEvent(new Event('resize'));
    await nextTick();
    expect(lines(wrapper)[1]).toBe('Viewport: wide');
  });

  it('stops the interval on unmount', () => {
    const wrapper = mount(App);
    expect(vi.getTimerCount()).toBe(1);
    wrapper.unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('removes the same resize handler it added', () => {
    const addSpy = vi.spyOn(window, 'addEventListener');
    const removeSpy = vi.spyOn(window, 'removeEventListener');
    const wrapper = mount(App);
    const added = resizeHandlers(addSpy);
    expect(added).toHaveLength(1);
    wrapper.unmount();
    expect(resizeHandlers(removeSpy)).toEqual(added);
  });

  it('frees only the resources of the unmounted copy', async () => {
    const first = mount(App);
    const second = mount(App);
    expect(vi.getTimerCount()).toBe(2);
    first.unmount();
    expect(vi.getTimerCount()).toBe(1);
    vi.advanceTimersByTime(2000);
    await nextTick();
    expect(lines(second)[0]).toBe('Ticks: 2');
  });

  it('keeps a single interval after the screen is opened again', async () => {
    mount(App).unmount();
    const again = mount(App);
    expect(vi.getTimerCount()).toBe(1);
    vi.advanceTimersByTime(1000);
    await nextTick();
    expect(lines(again)[0]).toBe('Ticks: 1');
  });
});
