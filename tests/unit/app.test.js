import { beforeEach, describe, expect, it } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { router } from '../../src/router.js';
import { operations, resetOperations } from '../../src/operations.js';

async function openAt(path) {
  await router.push(path);
  await router.isReady();
  return mount(App, { global: { plugins: [router] } });
}

function queueTitles(wrapper) {
  return wrapper.findAll('li.queue-item .title').map((item) => item.text());
}

describe('operations workspace', () => {
  beforeEach(async () => {
    resetOperations();
    await router.push('/');
  });

  it('shows the queue with every operation inside the layout', async () => {
    const wrapper = await openAt('/');
    expect(wrapper.get('h1').text()).toBe('Operations Workspace');
    expect(queueTitles(wrapper)).toEqual(['Refund order 1042', 'Check payout batch', 'Close duplicate ticket']);
    expect(wrapper.get('.count').text()).toBe('Shown: 3');
  });

  it('opens the editor of the clicked operation', async () => {
    const wrapper = await openAt('/');
    await wrapper.findAll('li.queue-item')[1].get('button').trigger('click');
    await flushPromises();
    expect(router.currentRoute.value.path).toBe('/editor/op-2');
    expect(wrapper.get('h1').text()).toBe('Operations Workspace');
    expect(wrapper.get('h2').text()).toBe('Editor op-2');
    expect(wrapper.get('input').element.value).toBe('Check payout batch');
  });

  it('opens the editor directly by address', async () => {
    const wrapper = await openAt('/editor/op-3');
    expect(wrapper.get('h2').text()).toBe('Editor op-3');
    expect(wrapper.get('input').element.value).toBe('Close duplicate ticket');
  });

  it('does not change the queue while the title is being edited', async () => {
    const wrapper = await openAt('/editor/op-1');
    await wrapper.get('input').setValue('Refund order 9999');
    expect(operations[0].title).toBe('Refund order 1042');
  });

  it('saves the trimmed title and returns to the queue', async () => {
    const wrapper = await openAt('/editor/op-1');
    await wrapper.get('input').setValue('  Refund order 2048  ');
    await wrapper.get('button.save').trigger('click');
    await flushPromises();
    expect(router.currentRoute.value.path).toBe('/');
    expect(queueTitles(wrapper)[0]).toBe('Refund order 2048');
  });

  it('disables Save for an empty title', async () => {
    const wrapper = await openAt('/editor/op-1');
    await wrapper.get('input').setValue('   ');
    expect(wrapper.get('button.save').attributes('disabled')).toBeDefined();
    await wrapper.get('button.save').trigger('click');
    await flushPromises();
    expect(operations[0].title).toBe('Refund order 1042');
  });

  it('cancels without saving the draft', async () => {
    const wrapper = await openAt('/editor/op-2');
    await wrapper.get('input').setValue('Something else');
    await wrapper.get('button.cancel').trigger('click');
    await flushPromises();
    expect(router.currentRoute.value.path).toBe('/');
    expect(queueTitles(wrapper)[1]).toBe('Check payout batch');
  });

  it('shows the new operation when the id in the address changes', async () => {
    const wrapper = await openAt('/editor/op-1');
    await wrapper.get('input').setValue('Unsaved draft');
    await router.push('/editor/op-2');
    await flushPromises();
    expect(wrapper.get('h2').text()).toBe('Editor op-2');
    expect(wrapper.get('input').element.value).toBe('Check payout batch');
  });

  it('shows Operation not found for an unknown id with a link back', async () => {
    const wrapper = await openAt('/editor/op-99');
    expect(wrapper.text()).toContain('Operation not found');
    expect(wrapper.find('input').exists()).toBe(false);
    await wrapper.get('a').trigger('click');
    await flushPromises();
    expect(router.currentRoute.value.path).toBe('/');
  });

  it('redirects an unknown address to the queue', async () => {
    const wrapper = await openAt('/reports/2026');
    expect(router.currentRoute.value.path).toBe('/');
    expect(queueTitles(wrapper)).toHaveLength(3);
  });

  it('filters the queue by status from the query', async () => {
    const wrapper = await openAt('/?status=done');
    expect(queueTitles(wrapper)).toEqual(['Close duplicate ticket']);
    expect(wrapper.get('.count').text()).toBe('Shown: 1');
  });

  it('switches the filter through the links and marks the active one', async () => {
    const wrapper = await openAt('/');
    const links = wrapper.findAll('a.filter');
    expect(links.map((link) => link.text())).toEqual(['All', 'Open', 'Done']);

    await links[1].trigger('click');
    await flushPromises();
    expect(router.currentRoute.value.query.status).toBe('open');
    expect(queueTitles(wrapper)).toEqual(['Refund order 1042', 'Check payout batch']);
    expect(wrapper.get('a.filter.active').text()).toBe('Open');
  });
});
