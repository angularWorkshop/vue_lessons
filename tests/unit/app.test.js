import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { router } from '../../src/router.js';
import { requests, resetApi, setLatency, setMode } from '../../src/operations-api.js';
import { useOperations } from '../../src/useOperations.js';

const mounted = [];

async function openAt(path) {
  await router.push(path);
  await router.isReady();
  const wrapper = mount(App, { global: { plugins: [router] } });
  mounted.push(wrapper);
  return wrapper;
}

function titles(wrapper) {
  return wrapper.findAll('li').map((li) => li.text());
}

describe('operations queue', () => {
  beforeEach(async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    resetApi();
    await router.push('/');
    requests.length = 0;
  });

  afterEach(() => {
    mounted.splice(0).forEach((wrapper) => wrapper.unmount());
    vi.useRealTimers();
  });

  it('shows Loading... first and then the queue', async () => {
    setLatency('', 50);
    const wrapper = await openAt('/');
    expect(wrapper.text()).toContain('Loading...');
    await vi.advanceTimersByTimeAsync(50);
    await flushPromises();
    expect(titles(wrapper)).toEqual(['Review queue']);
    expect(wrapper.text()).not.toContain('Loading...');
  });

  it('shows Nothing in queue without a list for an empty answer', async () => {
    setMode('empty');
    const wrapper = await openAt('/');
    await flushPromises();
    expect(wrapper.text()).toContain('Nothing in queue');
    expect(wrapper.find('ul').exists()).toBe(false);
  });

  it('shows the error with Retry that loads the queue again', async () => {
    setMode('error');
    const wrapper = await openAt('/');
    await flushPromises();
    expect(wrapper.text()).toContain('Error: network');

    setMode('success');
    await wrapper.get('button').trigger('click');
    await flushPromises();
    expect(titles(wrapper)).toEqual(['Review queue']);
    expect(wrapper.text()).not.toContain('Error: network');
  });

  it('takes the search from the q parameter on open', async () => {
    const wrapper = await openAt('/?q=alerts');
    await flushPromises();
    expect(wrapper.get('input').element.value).toBe('alerts');
    expect(requests).toEqual(['alerts']);
    expect(titles(wrapper)).toEqual(['Review alerts']);
  });

  it('writes the trimmed search into q 300 ms after typing and reloads', async () => {
    const wrapper = await openAt('/');
    await flushPromises();
    await wrapper.get('input').setValue('  billing ');
    await vi.advanceTimersByTimeAsync(299);
    expect(router.currentRoute.value.query.q).toBeUndefined();

    await vi.advanceTimersByTimeAsync(1);
    await flushPromises();
    expect(router.currentRoute.value.query.q).toBe('billing');
    expect(titles(wrapper)).toEqual(['Review billing']);
  });

  it('sends one request for quick typing', async () => {
    const wrapper = await openAt('/');
    await flushPromises();
    const input = wrapper.get('input');
    await input.setValue('b');
    await vi.advanceTimersByTimeAsync(100);
    await input.setValue('bi');
    await vi.advanceTimersByTimeAsync(100);
    await input.setValue('bill');
    await vi.advanceTimersByTimeAsync(300);
    await flushPromises();
    expect(requests).toEqual(['', 'bill']);
  });

  it('removes q from the address when the field is cleared', async () => {
    const wrapper = await openAt('/?q=alerts');
    await flushPromises();
    await wrapper.get('input').setValue('   ');
    await vi.advanceTimersByTimeAsync(300);
    await flushPromises();
    expect(router.currentRoute.value.query).toEqual({});
    expect(titles(wrapper)).toEqual(['Review queue']);
  });

  it('reloads the queue when the address changes from outside', async () => {
    const wrapper = await openAt('/?q=alerts');
    await flushPromises();
    await router.push('/?q=payouts');
    await flushPromises();
    expect(wrapper.get('input').element.value).toBe('payouts');
    expect(titles(wrapper)).toEqual(['Review payouts']);
  });

  it('keeps the newest answer when an older one arrives later', async () => {
    setLatency('slow', 1000);
    setLatency('fast', 100);
    const wrapper = await openAt('/');
    await flushPromises();

    await wrapper.get('input').setValue('slow');
    await vi.advanceTimersByTimeAsync(300);
    await wrapper.get('input').setValue('fast');
    await vi.advanceTimersByTimeAsync(300);
    await vi.advanceTimersByTimeAsync(100);
    await flushPromises();
    expect(titles(wrapper)).toEqual(['Review fast']);

    await vi.advanceTimersByTimeAsync(1000);
    await flushPromises();
    expect(titles(wrapper)).toEqual(['Review fast']);
    expect(wrapper.text()).not.toContain('Loading...');
  });

  it('does not change the address after the screen unmounts', async () => {
    const wrapper = await openAt('/');
    await flushPromises();
    await wrapper.get('input').setValue('late');
    wrapper.unmount();
    await vi.advanceTimersByTimeAsync(1000);
    expect(router.currentRoute.value.query.q).toBeUndefined();
  });
});

describe('useOperations', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    resetApi();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('ignores the answer and the error of an older load', async () => {
    setLatency('old', 500);
    const { state, load } = useOperations();
    const older = load('old');
    const newer = load('new');
    await newer;
    expect(state.items).toEqual([{ id: 'op-new', title: 'Review new' }]);
    expect(state.loading).toBe(false);

    setMode('error');
    await vi.advanceTimersByTimeAsync(500);
    await older;
    expect(state.error).toBe(null);
    expect(state.items).toEqual([{ id: 'op-new', title: 'Review new' }]);
  });
});
