import { describe, expect, it } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import ProfileView from '../../src/ProfileView.vue';
import { failNextProfile } from '../../src/api.ts';
import { dataOr, failure, load, loading, success } from '../../src/remote-resource.ts';

describe('remote resource helpers', () => {
  it('turns the loader result into success or error', async () => {
    await expect(load(() => Promise.resolve(7))).resolves.toEqual({ status: 'success', data: 7 });
    await expect(load(() => Promise.reject(new Error('Timeout')))).resolves.toEqual({ status: 'error', error: 'Timeout' });
  });

  it('returns data only for success and the fallback otherwise', () => {
    expect(dataOr(success(0), 5)).toBe(0);
    expect(dataOr(loading(), 5)).toBe(5);
    expect(dataOr(failure('Offline'), 5)).toBe(5);
  });
});

describe('ProfileView', () => {
  it('shows only Loading... while loading', () => {
    const wrapper = mount(ProfileView, { props: { resource: loading() } });
    expect(wrapper.get('.loading').text()).toBe('Loading...');
    expect(wrapper.find('.profile').exists()).toBe(false);
    expect(wrapper.find('.error').exists()).toBe(false);
  });

  it('shows the message and emits retry on error', async () => {
    const wrapper = mount(ProfileView, { props: { resource: failure('Offline') } });
    expect(wrapper.get('.error').text()).toContain('Offline');
    expect(wrapper.find('.profile').exists()).toBe(false);
    await wrapper.get('.retry').trigger('click');
    expect(wrapper.emitted('retry')).toEqual([[]]);
  });

  it('shows the profile on success', () => {
    const wrapper = mount(ProfileView, { props: { resource: success({ name: 'Ann', email: 'ann@site.io' }) } });
    expect(wrapper.get('.name').text()).toBe('Ann');
    expect(wrapper.get('.email').text()).toBe('ann@site.io');
    expect(wrapper.find('.loading').exists()).toBe(false);
  });
});

describe('App', () => {
  it('loads the profile and recovers after an error with Retry', async () => {
    failNextProfile();
    const wrapper = mount(App);
    expect(wrapper.get('.loading').exists()).toBe(true);
    expect(wrapper.get('.greeting').text()).toBe('Hello, Guest');
    await flushPromises();
    expect(wrapper.get('.error').text()).toContain('Profile service is down');
    await wrapper.get('.retry').trigger('click');
    await flushPromises();
    expect(wrapper.get('.name').text()).toBe('Nina');
    expect(wrapper.get('.greeting').text()).toBe('Hello, Nina');
  });
});
