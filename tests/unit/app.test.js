import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const notifications = (wrapper) => wrapper.findAll('input[type="checkbox"]')[0];
const channel = (wrapper, value) => wrapper.get(`input[type="checkbox"][value="${value}"]`);
const layout = (wrapper, value) => wrapper.get(`input[type="radio"][value="${value}"]`);

describe('settings form controls', () => {
  it('shows the saved settings in every control on load', () => {
    const wrapper = mount(App);

    expect(notifications(wrapper).element.checked).toBe(true);
    expect(channel(wrapper, 'email').element.checked).toBe(true);
    expect(channel(wrapper, 'push').element.checked).toBe(false);
    expect(layout(wrapper, 'compact').element.checked).toBe(true);
    expect(layout(wrapper, 'comfortable').element.checked).toBe(false);
    expect(wrapper.get('select').element.value).toBe('ru');
    expect(wrapper.text()).toContain('Уведомления: Вкл');
    expect(wrapper.text()).toContain('Каналы: email');
    expect(wrapper.text()).toContain('Режим: compact');
    expect(wrapper.text()).toContain('Язык: ru');
  });

  it('switches notifications off and on with the checkbox', async () => {
    const wrapper = mount(App);

    await notifications(wrapper).setValue(false);
    expect(wrapper.text()).toContain('Уведомления: Выкл');

    await notifications(wrapper).setValue(true);
    expect(wrapper.text()).toContain('Уведомления: Вкл');
  });

  it('collects checked channels into a list', async () => {
    const wrapper = mount(App);

    await channel(wrapper, 'push').setValue(true);
    expect(wrapper.text()).toContain('Каналы: email, push');

    await channel(wrapper, 'email').setValue(false);
    expect(wrapper.text()).toContain('Каналы: push');

    await channel(wrapper, 'push').setValue(false);
    expect(wrapper.text()).toContain('Каналы: нет');
  });

  it('keeps one layout selected in the radio group', async () => {
    const wrapper = mount(App);

    await layout(wrapper, 'comfortable').setValue();
    expect(wrapper.text()).toContain('Режим: comfortable');
    expect(layout(wrapper, 'compact').element.checked).toBe(false);

    await layout(wrapper, 'compact').setValue();
    expect(wrapper.text()).toContain('Режим: compact');
  });

  it('shows the language picked in the select', async () => {
    const wrapper = mount(App);

    await wrapper.get('select').setValue('en');
    expect(wrapper.text()).toContain('Язык: en');

    await wrapper.get('select').setValue('ru');
    expect(wrapper.text()).toContain('Язык: ru');
  });

  it('updates every control when the settings change in code', async () => {
    const wrapper = mount(App);

    wrapper.vm.settingsForm.notificationsEnabled = false;
    wrapper.vm.settingsForm.channels = ['push'];
    wrapper.vm.settingsForm.layoutMode = 'comfortable';
    wrapper.vm.settingsForm.language = 'en';
    await nextTick();

    expect(notifications(wrapper).element.checked).toBe(false);
    expect(channel(wrapper, 'email').element.checked).toBe(false);
    expect(channel(wrapper, 'push').element.checked).toBe(true);
    expect(layout(wrapper, 'comfortable').element.checked).toBe(true);
    expect(layout(wrapper, 'compact').element.checked).toBe(false);
    expect(wrapper.get('select').element.value).toBe('en');
  });
});
