import { afterEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

let wrapper;

function mountApp() {
  wrapper = mount(App, { attachTo: document.body });
  return wrapper;
}

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe('nextTick focus management', () => {
  it('shows the search input only after Open search', async () => {
    const app = mountApp();
    expect(app.find('.search').exists()).toBe(false);
    await app.get('.open').trigger('click');
    expect(app.find('.search').exists()).toBe(true);
  });

  it('focuses the new search input after render', async () => {
    const app = mountApp();
    await app.get('.open').trigger('click');
    expect(document.activeElement).toBe(app.get('.search').element);
  });

  it('closes the search on Escape and returns focus to the button', async () => {
    const app = mountApp();
    await app.get('.open').trigger('click');
    await app.get('.search').trigger('keydown', { key: 'Escape' });
    expect(app.find('.search').exists()).toBe(false);
    expect(document.activeElement).toBe(app.get('.open').element);
  });

  it('focuses the search again when it is reopened', async () => {
    const app = mountApp();
    await app.get('.open').trigger('click');
    await app.get('.search').trigger('keydown', { key: 'Escape' });
    await app.get('.open').trigger('click');
    expect(document.activeElement).toBe(app.get('.search').element);
  });

  it('adds an empty tag input and focuses it', async () => {
    const app = mountApp();
    await app.get('.add-tag').trigger('click');
    const inputs = app.findAll('.tag');
    expect(inputs.map(input => input.element.value)).toEqual(['vue', '']);
    expect(document.activeElement).toBe(inputs[1].element);
  });

  it('always focuses the newest tag input', async () => {
    const app = mountApp();
    await app.get('.add-tag').trigger('click');
    await app.findAll('.tag')[1].setValue('router');
    await app.get('.add-tag').trigger('click');
    const inputs = app.findAll('.tag');
    expect(inputs.map(input => input.element.value)).toEqual(['vue', 'router', '']);
    expect(document.activeElement).toBe(inputs[2].element);
  });
});
