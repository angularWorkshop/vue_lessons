import { beforeEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import App from '../../src/App.vue';

let observers;

class ResizeObserverMock {
  constructor(callback) {
    this.callback = callback;
    this.observed = [];
    this.disconnected = 0;
    observers.push(this);
  }

  observe(element) {
    if (!(element instanceof Element)) {
      throw new TypeError("Failed to execute 'observe' on 'ResizeObserver': parameter 1 is not of type 'Element'.");
    }
    this.observed.push(element);
  }

  disconnect() {
    this.disconnected += 1;
  }

  resize(width) {
    this.callback([{ contentRect: { width } }]);
  }
}

const lines = wrapper => wrapper.findAll('p').map(p => p.text());

describe('resize observer lifecycle', () => {
  beforeEach(() => {
    observers = [];
    globalThis.ResizeObserver = ResizeObserverMock;
  });

  it('observes the panel element once after mounting', () => {
    const wrapper = mount(App);
    expect(observers).toHaveLength(1);
    expect(observers[0].observed).toEqual([wrapper.get('.observer-screen').element]);
  });

  it('shows idle status until the first measurement', () => {
    const wrapper = mount(App);
    expect(lines(wrapper)).toEqual(['Width: 0', 'Status: Observer idle']);
  });

  it('renders the measured width rounded and marks the observer active', async () => {
    const wrapper = mount(App);
    observers[0].resize(320.4);
    await nextTick();
    expect(lines(wrapper)).toEqual(['Width: 320', 'Status: Observer active']);
  });

  it('follows every new measurement', async () => {
    const wrapper = mount(App);
    observers[0].resize(320);
    observers[0].resize(480.6);
    await nextTick();
    expect(lines(wrapper)[0]).toBe('Width: 481');
  });

  it('disconnects the observer on unmount', () => {
    const wrapper = mount(App);
    expect(observers[0].disconnected).toBe(0);
    wrapper.unmount();
    expect(observers[0].disconnected).toBe(1);
  });

  it('gives each panel its own observer and frees only its own', () => {
    const first = mount(App);
    const second = mount(App);
    expect(observers).toHaveLength(2);
    expect(observers[1].observed).toEqual([second.get('.observer-screen').element]);
    first.unmount();
    expect(observers.map(observer => observer.disconnected)).toEqual([1, 0]);
    second.unmount();
    expect(observers.map(observer => observer.disconnected)).toEqual([1, 1]);
  });
});
