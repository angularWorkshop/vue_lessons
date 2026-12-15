import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const clickButton = async (wrapper, label) => {
  const button = wrapper.findAll('button').find((item) => item.text() === label);
  expect(button, `button "${label}"`).toBeDefined();
  await button.trigger('click');
};

describe('App.vue', () => {
  it('withdraws and gives back the agreement', async () => {
    const wrapper = mount(App);
    expect(wrapper.text()).toContain('Согласие: подтверждено');

    await clickButton(wrapper, 'Сменить согласие');
    expect(wrapper.text()).toContain('Согласие: не подтверждено');

    await clickButton(wrapper, 'Сменить согласие');
    expect(wrapper.text()).toContain('Согласие: подтверждено');
  });

  it('submits the profile when the agreement is given', async () => {
    const wrapper = mount(App);
    expect(wrapper.text()).toContain('Статус: draft');

    await clickButton(wrapper, 'Продолжить регистрацию');

    expect(wrapper.text()).toContain('Статус: submitted');
  });

  it('keeps the draft status without the agreement', async () => {
    const wrapper = mount(App);

    await clickButton(wrapper, 'Сменить согласие');
    await clickButton(wrapper, 'Продолжить регистрацию');

    expect(wrapper.text()).toContain('Статус: draft');
    expect(wrapper.text()).not.toContain('Статус: submitted');
  });

  it('submits after the agreement is given back', async () => {
    const wrapper = mount(App);

    await clickButton(wrapper, 'Сменить согласие');
    await clickButton(wrapper, 'Продолжить регистрацию');
    await clickButton(wrapper, 'Сменить согласие');
    await clickButton(wrapper, 'Продолжить регистрацию');

    expect(wrapper.text()).toContain('Согласие: подтверждено');
    expect(wrapper.text()).toContain('Статус: submitted');
  });

  it('shows new values from profileForm.fields', async () => {
    const wrapper = mount(App);
    expect(wrapper.get('h1').text()).toBe('Аня');
    expect(wrapper.text()).toContain('anya@edutec.dev');
    expect(wrapper.text()).toContain('Трек: Vue Fundamentals');

    wrapper.vm.profileForm.fields.name = 'Макс';
    wrapper.vm.profileForm.fields.track = 'Vue Router';
    await wrapper.vm.$nextTick();

    expect(wrapper.get('h1').text()).toBe('Макс');
    expect(wrapper.text()).toContain('Трек: Vue Router');
  });

  it('shows the submit label from profileForm.ui', async () => {
    const wrapper = mount(App);
    const submitButton = wrapper.findAll('button')[1];
    expect(submitButton.text()).toBe('Продолжить регистрацию');

    wrapper.vm.profileForm.ui.submitLabel = 'Отправить';
    await wrapper.vm.$nextTick();

    expect(wrapper.findAll('button')[1].text()).toBe('Отправить');
  });

  it('gives every form its own state', async () => {
    const first = mount(App);
    const second = mount(App);

    await clickButton(first, 'Продолжить регистрацию');

    expect(first.text()).toContain('Статус: submitted');
    expect(second.text()).toContain('Статус: draft');
  });
});
