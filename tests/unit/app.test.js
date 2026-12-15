import { beforeEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';

const lines = wrapper => wrapper.findAll('p').map(p => p.text());

describe('self-updating watcher fix', () => {
  beforeEach(() => {
    document.title = 'Initial';
  });

  it('keeps the input raw value while showing a normalized preview', () => {
    const wrapper = mount(App);
    expect(wrapper.get('input').element.value).toBe('  Vue  ');
    expect(lines(wrapper)).toEqual(['Normalized: Vue', 'Status: ready']);
    expect(document.title).toBe('Search: Vue');
  });

  it('lets the user type a space between words', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('Router ');
    expect(wrapper.get('input').element.value).toBe('Router ');
    await wrapper.get('input').setValue('Router Lab');
    expect(wrapper.get('input').element.value).toBe('Router Lab');
    expect(lines(wrapper)[0]).toBe('Normalized: Router Lab');
  });

  it('updates the document title from the normalized query without rewriting the input', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('  Router Lab  ');
    expect(wrapper.get('input').element.value).toBe('  Router Lab  ');
    expect(lines(wrapper)[0]).toBe('Normalized: Router Lab');
    expect(document.title).toBe('Search: Router Lab');
  });

  it('treats a query of spaces as empty', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('   ');
    expect(wrapper.get('input').element.value).toBe('   ');
    expect(lines(wrapper)).toEqual(['Normalized:', 'Status: idle']);
    expect(document.title).toBe('Search');
  });

  it('returns to ready when text comes back', async () => {
    const wrapper = mount(App);
    await wrapper.get('input').setValue('');
    await wrapper.get('input').setValue(' Pinia');
    expect(lines(wrapper)).toEqual(['Normalized: Pinia', 'Status: ready']);
    expect(document.title).toBe('Search: Pinia');
  });

  it('does not touch the title when only the spaces around the query change', async () => {
    const wrapper = mount(App);
    document.title = 'Changed elsewhere';
    await wrapper.get('input').setValue('Vue   ');
    expect(document.title).toBe('Changed elsewhere');
  });
});
