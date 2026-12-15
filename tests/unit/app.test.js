import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

// jsdom has no IntersectionObserver: the tests replace it with a fake
// that remembers observed elements and lets a test report an intersection.
class FakeIntersectionObserver {
  static instances = [];

  constructor(callback) {
    this.callback = callback;
    this.elements = [];
    this.disconnected = false;
    FakeIntersectionObserver.instances.push(this);
  }

  observe(element) {
    this.elements.push(element);
  }

  unobserve(element) {
    this.elements = this.elements.filter(item => item !== element);
  }

  disconnect() {
    this.disconnected = true;
  }

  report(element, isIntersecting) {
    this.callback([{ target: element, isIntersecting }], this);
  }
}

let wrapper;

function card(id) {
  return wrapper.get(`article[data-id="${id}"]`);
}

function observerOf(id) {
  const element = card(id).element;
  const observer = FakeIntersectionObserver.instances.find(item => item.elements.includes(element));
  expect(observer, `no observer watches ${id}`).toBeDefined();
  return observer;
}

async function report(id, isIntersecting) {
  observerOf(id).report(card(id).element, isIntersecting);
  await wrapper.vm.$nextTick();
}

function activeCards() {
  return wrapper.findAll('article.active').map(item => item.attributes('data-id'));
}

beforeEach(() => {
  FakeIntersectionObserver.instances = [];
  vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
  wrapper = mount(App);
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  vi.unstubAllGlobals();
});

describe('viewport directive', () => {
  it('gives every card its own observer that watches only that card', () => {
    const ids = ['card-1', 'card-2', 'card-3', 'card-4'];
    expect(FakeIntersectionObserver.instances).toHaveLength(4);
    for (const id of ids) {
      expect(observerOf(id).elements).toEqual([card(id).element]);
    }
  });

  it('marks a card active when it enters the viewport', async () => {
    expect(wrapper.text()).toContain('Active: none');

    await report('card-2', true);
    expect(wrapper.text()).toContain('Active: card-2');
    expect(activeCards()).toEqual(['card-2']);
  });

  it('moves the highlight to the card that entered last', async () => {
    await report('card-2', true);
    await report('card-4', true);
    expect(wrapper.text()).toContain('Active: card-4');
    expect(activeCards()).toEqual(['card-4']);
  });

  it('ignores reports without an intersection', async () => {
    await report('card-3', false);
    expect(wrapper.text()).toContain('Active: none');
    expect(activeCards()).toEqual([]);

    await report('card-1', true);
    await report('card-1', false);
    await report('card-3', false);
    expect(wrapper.text()).toContain('Active: card-1');
    expect(activeCards()).toEqual(['card-1']);
  });

  it('disconnects every observer when the screen unmounts', () => {
    const observers = [...FakeIntersectionObserver.instances];
    expect(observers).toHaveLength(4);
    expect(observers.some(item => item.disconnected)).toBe(false);

    wrapper.unmount();
    wrapper = undefined;
    expect(observers.every(item => item.disconnected)).toBe(true);
  });

  it('keeps two screens independent', async () => {
    const first = wrapper;
    const firstObservers = [...FakeIntersectionObserver.instances];
    wrapper = mount(App);
    await report('card-3', true);

    expect(wrapper.text()).toContain('Active: card-3');
    expect(first.text()).toContain('Active: none');

    first.unmount();
    expect(firstObservers.every(item => item.disconnected)).toBe(true);
    expect(FakeIntersectionObserver.instances.slice(4).some(item => item.disconnected)).toBe(false);
  });
});
