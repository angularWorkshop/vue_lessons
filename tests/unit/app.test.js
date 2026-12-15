import { afterEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { studentProfile } from '../../src/student-profile.js';

const originalProfile = { ...studentProfile };

afterEach(() => {
  Object.assign(studentProfile, originalProfile);
});

describe('App.vue', () => {
  it('shows the student name in h1', () => {
    const wrapper = mount(App);
    expect(wrapper.get('h1').text()).toBe('Аня');
  });

  it('shows the role in .profile-card__role', () => {
    const wrapper = mount(App);
    expect(wrapper.get('.profile-card__role').text()).toBe('Frontend Student');
  });

  it('shows the current track, the goal and the skill focus', () => {
    const wrapper = mount(App);
    expect(wrapper.text()).toContain('Текущий трек: Single File Components');
    expect(wrapper.text()).toContain('Главная цель: Научиться читать SFC сверху вниз');
    expect(wrapper.text()).toContain('Фокус навыков: template, script setup, scoped styles');
  });

  it('has exactly one button with the action label', () => {
    const wrapper = mount(App);
    const buttons = wrapper.findAll('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0].text()).toBe('Открыть профиль');
  });

  it('scopes the styles to the component', () => {
    const wrapper = mount(App);
    const scopeAttributes = wrapper.element.getAttributeNames().filter((name) => name.startsWith('data-v-'));
    expect(scopeAttributes).toHaveLength(1);
    expect(wrapper.get('h1').attributes()).toHaveProperty(scopeAttributes[0]);
  });

  it('takes every text from the data module', () => {
    Object.assign(studentProfile, {
      name: 'Макс',
      role: 'Demo Role',
      currentTrack: 'Demo Track',
      goal: 'Demo Goal',
      skillFocus: 'Demo Skills',
      ctaLabel: 'Demo Action',
    });

    const wrapper = mount(App);
    expect(wrapper.get('h1').text()).toBe('Макс');
    expect(wrapper.get('.profile-card__role').text()).toBe('Demo Role');
    expect(wrapper.text()).toContain('Текущий трек: Demo Track');
    expect(wrapper.text()).toContain('Главная цель: Demo Goal');
    expect(wrapper.text()).toContain('Фокус навыков: Demo Skills');
    expect(wrapper.get('button').text()).toBe('Demo Action');
  });

  it('leaves no TODO placeholders on the screen', () => {
    const wrapper = mount(App);
    expect(wrapper.text()).not.toContain('TODO');
  });
});
