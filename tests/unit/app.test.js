import { afterEach, describe, expect, it, vi } from 'vitest';
import { reactive } from 'vue';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import FormGroup from '../../src/components/FormGroup.vue';
import FormField from '../../src/components/FormField.vue';
import FormPreview from '../../src/components/FormPreview.vue';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('form group via provide/inject', () => {
  it('renders the empty fallback first', () => {
    const wrapper = mount(App);
    expect(wrapper.get('.preview').text()).toBe('Preview: Guest / missing@example.com');
    expect(wrapper.findAll('input').map(input => input.element.value)).toEqual(['', '']);
  });

  it('updates preview after typing into the shared form state', async () => {
    const wrapper = mount(App);
    const inputs = wrapper.findAll('input');
    await inputs[0].setValue('Nina');
    await inputs[1].setValue('nina@example.com');
    expect(wrapper.get('.preview').text()).toBe('Preview: Nina / nina@example.com');
  });

  it('clears the fields and the preview with Reset', async () => {
    const wrapper = mount(App);
    const inputs = wrapper.findAll('input');
    await inputs[0].setValue('Nina');
    await wrapper.get('.reset').trigger('click');
    expect(inputs[0].element.value).toBe('');
    expect(wrapper.get('.preview').text()).toBe('Preview: Guest / missing@example.com');
  });

  it('lets FormField read and update the provided group', async () => {
    const group = { values: reactive({ name: '', email: 'old@example.com' }), update: vi.fn() };
    const field = mount(FormField, {
      props: { field: 'email', label: 'Email' },
      global: { provide: { 'form-group': group } },
    });
    expect(field.get('input').element.value).toBe('old@example.com');
    expect(field.text()).toContain('Email');
    await field.get('input').setValue('new@example.com');
    expect(group.update).toHaveBeenCalledWith('email', 'new@example.com');
  });

  it('shows the provided values in FormPreview', () => {
    const preview = mount(FormPreview, {
      global: { provide: { 'form-group': { values: { name: 'Lev', email: 'lev@example.com' }, update() {} } } },
    });
    expect(preview.text()).toBe('Preview: Lev / lev@example.com');
  });

  it('falls back to empty values outside a group without warnings', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const preview = mount(FormPreview);
    expect(preview.text()).toBe('Preview: Guest / missing@example.com');
    expect(warn).not.toHaveBeenCalled();
  });

  it('keeps two groups apart', async () => {
    const first = mount(FormGroup);
    const second = mount(FormGroup);
    await first.findAll('input')[0].setValue('Ira');
    expect(first.get('.preview').text()).toBe('Preview: Ira / missing@example.com');
    expect(second.get('.preview').text()).toBe('Preview: Guest / missing@example.com');
  });
});
