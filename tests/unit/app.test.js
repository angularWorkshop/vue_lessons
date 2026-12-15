import { afterEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import WorkspaceHero from '../../src/components/WorkspaceHero.vue';
import WorkspaceChecklist from '../../src/components/WorkspaceChecklist.vue';
import { workspaceOverview } from '../../src/workspace-overview.js';

const originalOverview = { ...workspaceOverview };

afterEach(() => {
  Object.assign(workspaceOverview, originalOverview);
});

describe('WorkspaceHero.vue', () => {
  it('shows the label, title, greeting and track on its own', () => {
    const hero = mount(WorkspaceHero);
    expect(hero.get('.hero-card__eyebrow').text()).toBe('EduTec Vue');
    expect(hero.get('h1').text()).toBe('Workspace Split into Components');
    expect(hero.text()).toContain('Добро пожаловать, Аня');
    expect(hero.text()).toContain('Текущий трек: Single File Components');
  });
});

describe('WorkspaceChecklist.vue', () => {
  it('shows the heading, two items and one button on its own', () => {
    const checklist = mount(WorkspaceChecklist);
    expect(checklist.get('h2').text()).toBe('Что уже вынесено в компоненты');
    const items = checklist.findAll('li');
    expect(items).toHaveLength(2);
    expect(items[0].text()).toBe('Отдельный hero-блок с главным экраном');
    expect(items[1].text()).toBe('Отдельный checklist-блок с текущим прогрессом');
    const buttons = checklist.findAll('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0].text()).toBe('Открыть дерево компонентов');
  });
});

describe('App.vue', () => {
  it('renders the hero block through WorkspaceHero', () => {
    const wrapper = mount(App);
    const hero = wrapper.findComponent(WorkspaceHero);
    expect(hero.exists()).toBe(true);
    expect(hero.get('h1').text()).toBe('Workspace Split into Components');
  });

  it('renders the checklist block through WorkspaceChecklist', () => {
    const wrapper = mount(App);
    const checklist = wrapper.findComponent(WorkspaceChecklist);
    expect(checklist.exists()).toBe(true);
    expect(checklist.findAll('li')).toHaveLength(2);
    expect(checklist.get('button').text()).toBe('Открыть дерево компонентов');
  });

  it('puts the hero before the checklist inside .workspace-shell', () => {
    const wrapper = mount(App);
    const blocks = wrapper.get('.workspace-shell').element.children;
    expect(blocks).toHaveLength(2);
    expect(blocks[0].classList.contains('hero-card')).toBe(true);
    expect(blocks[1].classList.contains('checklist-card')).toBe(true);
  });

  it('keeps one h1 and one button on the whole screen', () => {
    const wrapper = mount(App);
    expect(wrapper.findAll('h1')).toHaveLength(1);
    expect(wrapper.findAll('button')).toHaveLength(1);
  });

  it('gives each block its own scoped styles', () => {
    const wrapper = mount(App);
    const scopeIds = (selector) =>
      Object.keys(wrapper.get(selector).attributes()).filter((name) => name.startsWith('data-v-'));
    const heroScope = scopeIds('.hero-card h1');
    const checklistScope = scopeIds('.checklist-card h2');
    expect(heroScope).toHaveLength(1);
    expect(checklistScope).toHaveLength(1);
    expect(heroScope[0]).not.toBe(checklistScope[0]);
  });

  it('takes the texts in both blocks from the data module', () => {
    Object.assign(workspaceOverview, {
      title: 'Demo Title',
      studentName: 'Макс',
      itemOne: 'Demo One',
      ctaLabel: 'Demo Action',
    });

    const wrapper = mount(App);
    const hero = wrapper.findComponent(WorkspaceHero);
    const checklist = wrapper.findComponent(WorkspaceChecklist);
    expect(hero.get('h1').text()).toBe('Demo Title');
    expect(hero.text()).toContain('Добро пожаловать, Макс');
    expect(checklist.get('li').text()).toBe('Demo One');
    expect(checklist.get('button').text()).toBe('Demo Action');
  });
});
