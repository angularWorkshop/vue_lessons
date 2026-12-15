import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

let wrapper;

function mountApp() {
  wrapper = mount(App, { attachTo: document.body });
  return wrapper;
}

function menu(name) {
  return wrapper.get(`.menu.${name}`);
}

async function clickDocument(element) {
  element.click();
  await wrapper.vm.$nextTick();
}

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  vi.restoreAllMocks();
});

describe('click outside directive', () => {
  it('closes the open menu after a click outside it', async () => {
    mountApp();
    await menu('filters').get('.toggle').trigger('click');
    expect(menu('filters').find('.dropdown').exists()).toBe(true);

    await clickDocument(wrapper.get('h1').element);
    expect(menu('filters').find('.dropdown').exists()).toBe(false);
  });

  it('closes the open menu after a click on the empty page', async () => {
    mountApp();
    await menu('sort').get('.toggle').trigger('click');
    await clickDocument(document.body);
    expect(menu('sort').find('.dropdown').exists()).toBe(false);
  });

  it('keeps the menu open after clicks inside it, including nested elements', async () => {
    mountApp();
    await menu('filters').get('.toggle').trigger('click');

    await clickDocument(menu('filters').get('.inner').element);
    await clickDocument(menu('filters').get('strong').element);
    await clickDocument(menu('filters').get('.dropdown p').element);
    expect(menu('filters').find('.dropdown').exists()).toBe(true);

    await clickDocument(document.body);
    expect(menu('filters').find('.dropdown').exists()).toBe(false);
  });

  it('closes one menu when the other one is opened', async () => {
    mountApp();
    await menu('filters').get('.toggle').trigger('click');
    await menu('sort').get('.toggle').trigger('click');

    expect(menu('filters').find('.dropdown').exists()).toBe(false);
    expect(menu('sort').find('.dropdown').exists()).toBe(true);
  });

  it('lets the toggle button close and reopen its own menu', async () => {
    mountApp();
    const toggle = menu('filters').get('.toggle');
    await toggle.trigger('click');
    await toggle.trigger('click');
    expect(menu('filters').find('.dropdown').exists()).toBe(false);

    await toggle.trigger('click');
    expect(menu('filters').find('.dropdown').exists()).toBe(true);
    await clickDocument(document.body);
    expect(menu('filters').find('.dropdown').exists()).toBe(false);
  });

  it('adds one document click listener per menu and removes the same listeners on unmount', async () => {
    const add = vi.spyOn(document, 'addEventListener');
    const remove = vi.spyOn(document, 'removeEventListener');
    mountApp();

    const added = add.mock.calls.filter(([type]) => type === 'click').map(([, handler]) => handler);
    expect(added).toHaveLength(2);

    wrapper.unmount();
    wrapper = undefined;
    const removed = remove.mock.calls.filter(([type]) => type === 'click').map(([, handler]) => handler);
    expect(removed).toHaveLength(2);
    expect(removed).toEqual(expect.arrayContaining(added));
  });
});
