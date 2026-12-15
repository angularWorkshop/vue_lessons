import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import ConfirmModal from '../../src/ConfirmModal.vue';

describe('ConfirmModal', () => {
  it('shows the title and the confirm label from props', () => {
    const wrapper = mount(ConfirmModal, { props: { title: 'Delete file', confirmLabel: 'Delete' } });
    expect(wrapper.get('h2').text()).toBe('Delete file');
    expect(wrapper.get('.confirm').text()).toBe('Delete');
  });

  it('uses Confirm as the default label', () => {
    const wrapper = mount(ConfirmModal, { props: { title: 'Delete file' } });
    expect(wrapper.get('.confirm').text()).toBe('Confirm');
    expect(wrapper.get('.confirm').attributes('disabled')).toBeUndefined();
  });

  it('emits confirm with an accepted result and an empty reason', async () => {
    const wrapper = mount(ConfirmModal, { props: { title: 'Delete file' } });
    await wrapper.get('.confirm').trigger('click');
    expect(wrapper.emitted('confirm')).toEqual([[{ accepted: true, reason: '' }]]);
  });

  it('trims the reason in the result', async () => {
    const wrapper = mount(ConfirmModal, { props: { title: 'Delete file' } });
    await wrapper.get('.reason').setValue('  Duplicate  ');
    await wrapper.get('.confirm').trigger('click');
    expect(wrapper.emitted('confirm')).toEqual([[{ accepted: true, reason: 'Duplicate' }]]);
  });

  it('blocks confirm until a required reason is typed', async () => {
    const wrapper = mount(ConfirmModal, { props: { title: 'Delete file', requireReason: true } });
    expect(wrapper.get('.confirm').attributes('disabled')).toBeDefined();
    await wrapper.get('.reason').setValue('   ');
    expect(wrapper.get('.confirm').attributes('disabled')).toBeDefined();
    await wrapper.get('.confirm').trigger('click');
    expect(wrapper.emitted('confirm')).toBeUndefined();
    await wrapper.get('.reason').setValue('Old');
    expect(wrapper.get('.confirm').attributes('disabled')).toBeUndefined();
  });

  it('emits cancel without a payload', async () => {
    const wrapper = mount(ConfirmModal, { props: { title: 'Delete file' } });
    await wrapper.get('.cancel').trigger('click');
    expect(wrapper.emitted('cancel')).toEqual([[]]);
  });
});

describe('App', () => {
  it('shows the result with the reason after Archive', async () => {
    const wrapper = mount(App);
    expect(wrapper.get('.result').text()).toBe('pending');
    expect(wrapper.get('.confirm').text()).toBe('Archive');
    await wrapper.get('.reason').setValue('Too old');
    await wrapper.get('.confirm').trigger('click');
    expect(wrapper.get('.result').text()).toBe('accepted: Too old');
  });

  it('shows cancelled after Cancel', async () => {
    const wrapper = mount(App);
    await wrapper.get('.cancel').trigger('click');
    expect(wrapper.get('.result').text()).toBe('cancelled');
  });
});
