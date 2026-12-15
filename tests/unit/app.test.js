import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import ProfileNameField from '../../src/components/ProfileNameField.vue';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('defineModel profile field', () => {
  it('starts with the parent name in the field and in the preview', () => {
    const wrapper = mount(App);
    expect(wrapper.get('input').element.value).toBe('Аня');
    expect(wrapper.get('.preview').text()).toBe('Preview: Аня');
  });

  it('updates the parent preview through the child input', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('Мила');
    expect(wrapper.get('.preview').text()).toBe('Preview: Мила');
  });

  it('edits the name without mutating the prop', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const wrapper = mount(App);
    await wrapper.get('input').setValue('Олег');
    expect(warn).not.toHaveBeenCalled();
  });

  it('shows the parent value again after Reset', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('Мила');
    await wrapper.get('.reset').trigger('click');
    expect(wrapper.get('input').element.value).toBe('Аня');
    expect(wrapper.get('.preview').text()).toBe('Preview: Аня');
  });

  it('empties the name in the parent with Clear', async () => {
    const wrapper = mount(App);
    await wrapper.get('.clear').trigger('click');
    expect(wrapper.get('input').element.value).toBe('');
    expect(wrapper.get('.preview').text()).toBe('Preview:');
  });

  it('emits update:modelValue from the field and from Clear', async () => {
    const field = mount(ProfileNameField, { props: { modelValue: 'Олег' } });
    await field.get('input').setValue('Олеся');
    await field.get('.clear').trigger('click');
    expect(field.emitted('update:modelValue')).toEqual([['Олеся'], ['']]);
  });

  it('shows a new modelValue passed by the parent', async () => {
    const field = mount(ProfileNameField, { props: { modelValue: 'Олег' } });
    expect(field.get('input').element.value).toBe('Олег');
    await field.setProps({ modelValue: 'Вера' });
    expect(field.get('input').element.value).toBe('Вера');
  });
});
