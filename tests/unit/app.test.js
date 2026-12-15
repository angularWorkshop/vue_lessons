import { describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { validateProfile } from '../../src/profile.ts';
import { useForm } from '../../src/useForm.ts';

const start = { title: 'Draft', pages: 10 };

function validateBook(values) {
  return values.title.trim() ? {} : { title: 'Title is required' };
}

describe('useForm', () => {
  it('copies the initial values and tracks unsaved changes', () => {
    const form = useForm(start, validateBook);
    expect(form.values).toEqual(start);
    expect(form.dirty.value).toBe(false);
    form.setField('pages', 12);
    expect(form.dirty.value).toBe(true);
    form.setField('pages', 10);
    expect(form.dirty.value).toBe(false);
    expect(start.pages).toBe(10);
  });

  it('does not submit invalid values and keeps the errors', () => {
    const form = useForm(start, validateBook);
    const onValid = vi.fn();
    form.setField('title', '   ');
    expect(form.submit(onValid)).toBe(false);
    expect(onValid).not.toHaveBeenCalled();
    expect(form.errors.value).toEqual({ title: 'Title is required' });
  });

  it('submits a copy of valid values and clears old errors', () => {
    const form = useForm(start, validateBook);
    form.setField('title', '');
    form.submit(() => {});
    form.setField('title', 'Vue');
    const onValid = vi.fn();
    expect(form.submit(onValid)).toBe(true);
    expect(form.errors.value).toEqual({});
    const result = onValid.mock.calls[0][0];
    expect(result).toEqual({ title: 'Vue', pages: 10 });
    form.setField('title', 'Changed later');
    expect(result.title).toBe('Vue');
  });

  it('resets values and errors', () => {
    const form = useForm(start, validateBook);
    form.setField('title', '');
    form.submit(() => {});
    form.reset();
    expect(form.values).toEqual(start);
    expect(form.errors.value).toEqual({});
    expect(form.dirty.value).toBe(false);
  });
});

describe('validateProfile', () => {
  it('reports each wrong field and nothing for a valid profile', () => {
    expect(validateProfile({ name: '  ', email: 'nina', age: 12, newsletter: false })).toEqual({
      name: 'Name is required',
      email: 'Email looks wrong',
      age: 'Age must be from 13 to 120',
    });
    expect(validateProfile({ name: 'Nina', email: 'nina@example.com', age: 121, newsletter: true })).toEqual({
      age: 'Age must be from 13 to 120',
    });
    expect(validateProfile({ name: 'Nina', email: 'nina@example.com', age: 30, newsletter: true })).toEqual({});
  });
});

describe('App', () => {
  it('shows field errors and does not save an invalid profile', async () => {
    const wrapper = mount(App);
    await wrapper.get('.email').setValue('nina');
    await wrapper.get('form').trigger('submit');
    expect(wrapper.get('.error-name').text()).toBe('Name is required');
    expect(wrapper.get('.error-email').text()).toBe('Email looks wrong');
    expect(wrapper.find('.error-age').exists()).toBe(false);
    expect(wrapper.find('.saved').exists()).toBe(false);
  });

  it('saves a valid profile with the age as a number', async () => {
    const wrapper = mount(App);
    expect(wrapper.find('.dirty').exists()).toBe(false);
    await wrapper.get('.name').setValue('Nina');
    await wrapper.get('.email').setValue('nina@example.com');
    await wrapper.get('.age').setValue('30');
    await wrapper.get('.newsletter').setValue(true);
    expect(wrapper.get('.dirty').text()).toBe('Unsaved changes');
    await wrapper.get('form').trigger('submit');
    expect(wrapper.get('.saved').text()).toBe('Saved: Nina, 30, newsletter');
  });

  it('clears the fields and errors on Reset', async () => {
    const wrapper = mount(App);
    await wrapper.get('.name').setValue('Nina');
    await wrapper.get('form').trigger('submit');
    await wrapper.get('.reset').trigger('click');
    expect(wrapper.get('.name').element.value).toBe('');
    expect(wrapper.find('.error').exists()).toBe(false);
    expect(wrapper.find('.dirty').exists()).toBe(false);
  });
});
