import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const nameInput = (wrapper) => wrapper.get('input[type="text"]');
const emailInput = (wrapper) => wrapper.get('input[type="email"]');
const agreementBox = (wrapper) => wrapper.get('input[type="checkbox"]');
const line = (wrapper, start) =>
  wrapper.findAll('p').map((p) => p.element.textContent).find((text) => text.startsWith(start));

describe('registration form v-model', () => {
  it('fills the inputs from the form state on load', () => {
    const wrapper = mount(App);

    expect(nameInput(wrapper).element.value).toBe('Аня');
    expect(emailInput(wrapper).element.value).toBe('anya@edutec.dev');
    expect(agreementBox(wrapper).element.checked).toBe(false);
    expect(wrapper.text()).toContain('Согласие: нет');
    expect(wrapper.text()).toContain('Статус: idle');
    expect(wrapper.text()).toContain('Форма ещё не отправлена');
  });

  it('shows typed name and email in the summary', async () => {
    const wrapper = mount(App);

    await nameInput(wrapper).setValue('Маша');
    await emailInput(wrapper).setValue('masha@edutec.dev');

    expect(line(wrapper, 'Имя:')).toBe('Имя: Маша');
    expect(line(wrapper, 'Email:')).toBe('Email: masha@edutec.dev');
  });

  it('trims spaces around typed values', async () => {
    const wrapper = mount(App);

    await nameInput(wrapper).setValue('   Маша  ');
    await emailInput(wrapper).setValue(' masha@edutec.dev ');

    expect(line(wrapper, 'Имя:')).toBe('Имя: Маша');
    expect(line(wrapper, 'Email:')).toBe('Email: masha@edutec.dev');
  });

  it('follows the agreement checkbox both ways', async () => {
    const wrapper = mount(App);

    await agreementBox(wrapper).setValue(true);
    expect(wrapper.text()).toContain('Согласие: да');

    await agreementBox(wrapper).setValue(false);
    expect(wrapper.text()).toContain('Согласие: нет');
  });

  it('updates the inputs when the form state changes in code', async () => {
    const wrapper = mount(App);

    wrapper.vm.form.fields.name = 'Олег';
    wrapper.vm.form.fields.email = 'oleg@edutec.dev';
    wrapper.vm.form.agreementAccepted = true;
    await nextTick();

    expect(nameInput(wrapper).element.value).toBe('Олег');
    expect(emailInput(wrapper).element.value).toBe('oleg@edutec.dev');
    expect(agreementBox(wrapper).element.checked).toBe(true);
  });

  it('saves the registration when the fields are filled and the agreement is checked', async () => {
    const wrapper = mount(App);

    await nameInput(wrapper).setValue('Маша');
    await agreementBox(wrapper).setValue(true);
    await wrapper.get('form').trigger('submit');

    expect(wrapper.text()).toContain('Статус: submitted');
    expect(wrapper.text()).toContain('Регистрация сохранена');
    expect(wrapper.text()).not.toContain('Форма ещё не отправлена');
  });

  it('does not save without the agreement', async () => {
    const wrapper = mount(App);

    await wrapper.get('form').trigger('submit');

    expect(wrapper.text()).toContain('Статус: invalid');
    expect(wrapper.text()).toContain('Нужно согласие с условиями');
    expect(wrapper.text()).not.toContain('Регистрация сохранена');
  });

  it('does not save with a name made of spaces', async () => {
    const wrapper = mount(App);

    await nameInput(wrapper).setValue('   ');
    await agreementBox(wrapper).setValue(true);
    await wrapper.get('form').trigger('submit');

    expect(wrapper.text()).toContain('Статус: invalid');
    expect(wrapper.text()).toContain('Заполни имя и email');
    expect(wrapper.text()).not.toContain('Регистрация сохранена');
  });

  it('does not save with an empty email', async () => {
    const wrapper = mount(App);

    await emailInput(wrapper).setValue('');
    await agreementBox(wrapper).setValue(true);
    await wrapper.get('form').trigger('submit');

    expect(wrapper.text()).toContain('Статус: invalid');
    expect(wrapper.text()).toContain('Заполни имя и email');
  });
});
