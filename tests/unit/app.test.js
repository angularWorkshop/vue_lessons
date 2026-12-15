import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { bootcampScreen } from '../../src/bootcamp-screen.js';

const originalScreen = { ...bootcampScreen };

afterEach(() => {
  Object.assign(bootcampScreen, originalScreen);
  document.body.innerHTML = '';
});

describe('main.js', () => {
  beforeEach(() => {
    vi.resetModules();
    document.body.innerHTML = '<div id="app"></div>';
  });

  it('shows the app inside the #app container', async () => {
    await import('../../src/main.js');

    const container = document.querySelector('#app');
    expect(container.querySelector('[data-testid="app-shell"]')).not.toBeNull();
    expect(container.querySelector('h1')).not.toBeNull();
  });
});

describe('App.vue', () => {
  it('shows the product label in .eyebrow', () => {
    const wrapper = mount(App);
    expect(wrapper.get('.eyebrow').text()).toBe('EduTec Vue');
  });

  it('shows the screen title in h1', () => {
    const wrapper = mount(App);
    expect(wrapper.get('h1').text()).toBe('Vue Bootcamp Workspace');
  });

  it('greets the student by name', () => {
    const wrapper = mount(App);
    expect(wrapper.text()).toContain('Добро пожаловать, Аня');
  });

  it('shows the current track and the next lesson', () => {
    const wrapper = mount(App);
    expect(wrapper.text()).toContain('Текущий трек: First Contact with Vue');
    expect(wrapper.text()).toContain('Следующий шаг: Single File Components');
  });

  it('has exactly one button with the action label', () => {
    const wrapper = mount(App);
    const buttons = wrapper.findAll('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0].text()).toBe('Открыть workspace');
  });

  it('takes every text from the data module', () => {
    Object.assign(bootcampScreen, {
      productLabel: 'Demo Label',
      title: 'Demo Title',
      studentName: 'Макс',
      currentTrack: 'Demo Track',
      nextLesson: 'Demo Lesson',
      ctaLabel: 'Demo Action',
    });

    const wrapper = mount(App);
    expect(wrapper.get('.eyebrow').text()).toBe('Demo Label');
    expect(wrapper.get('h1').text()).toBe('Demo Title');
    expect(wrapper.text()).toContain('Добро пожаловать, Макс');
    expect(wrapper.text()).toContain('Текущий трек: Demo Track');
    expect(wrapper.text()).toContain('Следующий шаг: Demo Lesson');
    expect(wrapper.get('button').text()).toBe('Demo Action');
  });

  it('leaves no TODO placeholders on the screen', () => {
    const wrapper = mount(App);
    expect(wrapper.text()).not.toContain('TODO');
  });
});
