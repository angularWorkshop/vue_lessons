import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const findButton = (wrapper, label) => {
  const button = wrapper.findAll('button').find((item) => item.text() === label);
  expect(button, `button "${label}"`).toBeDefined();
  return button;
};

describe('App.vue', () => {
  it('starts with the attributes and classes from the seed', () => {
    const wrapper = mount(App);
    const card = wrapper.get('section.status-card');
    expect(card.attributes('data-status')).toBe('warning');
    expect(card.attributes('aria-label')).toBe('Карточка состояния секции Vue');
    expect(card.classes()).toContain('status-card--warning');
    expect(card.classes()).toContain('status-card--pinned');
    expect(card.classes()).not.toContain('status-card--compact');
  });

  it('drops the warning look after the card is marked as checked', async () => {
    const wrapper = mount(App);

    await findButton(wrapper, 'Отметить проверенным').trigger('click');

    const card = wrapper.get('section.status-card');
    expect(card.attributes('data-status')).toBe('ok');
    expect(card.classes()).not.toContain('status-card--warning');
    expect(wrapper.text()).toContain('Состояние: ok');
    expect(wrapper.get('.eyebrow').text()).toBe('Привязки проверены');
  });

  it('unpins and pins the card again', async () => {
    const wrapper = mount(App);
    const pin = findButton(wrapper, 'Закрепить');

    await pin.trigger('click');
    expect(wrapper.get('section.status-card').classes()).not.toContain('status-card--pinned');

    await pin.trigger('click');
    expect(wrapper.get('section.status-card').classes()).toContain('status-card--pinned');
  });

  it('switches the compact look and keeps the base class', async () => {
    const wrapper = mount(App);

    await findButton(wrapper, 'Компактный вид').trigger('click');

    const card = wrapper.get('section.status-card');
    expect(card.classes()).toContain('status-card--compact');
    expect(card.classes()).toContain('status-card');
    expect(card.classes()).toContain('status-card--pinned');
  });

  it('marks the toggle buttons with aria-pressed', async () => {
    const wrapper = mount(App);
    expect(findButton(wrapper, 'Закрепить').attributes('aria-pressed')).toBe('true');
    expect(findButton(wrapper, 'Компактный вид').attributes('aria-pressed')).toBe('false');

    await findButton(wrapper, 'Закрепить').trigger('click');
    await findButton(wrapper, 'Компактный вид').trigger('click');

    expect(findButton(wrapper, 'Закрепить').attributes('aria-pressed')).toBe('false');
    expect(findButton(wrapper, 'Компактный вид').attributes('aria-pressed')).toBe('true');
  });

  it('follows any status and label written to card', async () => {
    const wrapper = mount(App);

    wrapper.vm.card.status = 'error';
    wrapper.vm.card.ariaLabel = 'Карточка с ошибкой';
    await wrapper.vm.$nextTick();

    const card = wrapper.get('section.status-card');
    expect(card.attributes('data-status')).toBe('error');
    expect(card.attributes('aria-label')).toBe('Карточка с ошибкой');
    expect(card.classes()).not.toContain('status-card--warning');
  });
});
