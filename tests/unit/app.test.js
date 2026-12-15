import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';

const state = { loads: [], failChart: false };

function trackLoads(path, name) {
  vi.doMock(path, async (importOriginal) => {
    state.loads.push(name);
    if (name === 'chart' && state.failChart) {
      throw new Error('chunk is offline');
    }
    return importOriginal();
  });
}

async function openAt(path) {
  const { router } = await import('../../src/router.js');
  const { default: App } = await import('../../src/App.vue');
  await router.push(path);
  await router.isReady();
  const wrapper = mount(App, { global: { plugins: [router] } });
  await flushPromises();
  return { wrapper, router };
}

async function showChart(wrapper) {
  await wrapper.get('button.toggle-chart').trigger('click');
}

describe('lazy routes and async panels', () => {
  beforeEach(() => {
    vi.resetModules();
    state.loads.length = 0;
    state.failChart = false;
    trackLoads('../../src/pages/ReportsPage.vue', 'reports');
    trackLoads('../../src/pages/SettingsPage.vue', 'settings');
    trackLoads('../../src/pages/NotFoundPage.vue', 'not-found');
    trackLoads('../../src/panels/ChartPanel.vue', 'chart');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('opens Home without loading the other pages', async () => {
    const { wrapper } = await openAt('/');
    expect(wrapper.get('h2').text()).toBe('Home');
    expect(state.loads).toEqual([]);
  });

  it('loads the reports page only after its link is clicked', async () => {
    const { wrapper, router } = await openAt('/');
    expect(state.loads).not.toContain('reports');
    await wrapper.get('a[href="/reports"]').trigger('click');
    await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/reports'));
    await flushPromises();
    expect(wrapper.get('h2').text()).toBe('Reports');
    expect(state.loads).toEqual(['reports']);
  });

  it('loads only the settings page when it is opened by address', async () => {
    const { wrapper } = await openAt('/settings');
    expect(wrapper.get('h2').text()).toBe('Settings');
    expect(state.loads).toEqual(['settings']);
  });

  it('loads the not-found page only for an unknown address', async () => {
    const { wrapper } = await openAt('/nope');
    expect(wrapper.get('h2').text()).toBe('Page not found');
    expect(state.loads).toEqual(['not-found']);
  });

  it('keeps the chart hidden and unloaded until the button is clicked', async () => {
    const { wrapper } = await openAt('/reports');
    expect(wrapper.get('.summary').text()).toBe('Total: 1240 orders');
    expect(wrapper.get('button.toggle-chart').text()).toBe('Show chart');
    expect(wrapper.find('.chart').exists()).toBe(false);
    expect(state.loads).not.toContain('chart');
  });

  it('shows the loading text first and then the chart', async () => {
    const { wrapper } = await openAt('/reports');
    await showChart(wrapper);
    expect(wrapper.find('.panel-loading').exists()).toBe(true);
    expect(wrapper.get('.panel-loading').text()).toBe('Loading chart...');
    await vi.waitFor(() => expect(wrapper.find('.chart').exists()).toBe(true));
    expect(wrapper.findAll('.chart .bar')).toHaveLength(3);
    expect(wrapper.find('.panel-loading').exists()).toBe(false);
    expect(wrapper.get('button.toggle-chart').text()).toBe('Hide chart');
    expect(state.loads).toEqual(['reports', 'chart']);
  });

  it('hides the chart and shows it again without a second load', async () => {
    const { wrapper } = await openAt('/reports');
    await showChart(wrapper);
    await vi.waitFor(() => expect(wrapper.find('.chart').exists()).toBe(true));
    await showChart(wrapper);
    expect(wrapper.find('.chart').exists()).toBe(false);
    expect(wrapper.get('button.toggle-chart').text()).toBe('Show chart');
    await showChart(wrapper);
    expect(wrapper.find('.panel-loading').exists()).toBe(false);
    expect(wrapper.find('.chart').exists()).toBe(true);
    expect(state.loads.filter((name) => name === 'chart')).toHaveLength(1);
  });

  it('shows an error instead of the chart when it fails to load and keeps the page working', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
    state.failChart = true;
    const { wrapper, router } = await openAt('/reports');
    await showChart(wrapper);
    await vi.waitFor(() => expect(wrapper.find('.panel-error').exists()).toBe(true));
    expect(wrapper.get('.panel-error').text()).toBe('Chart failed to load');
    expect(wrapper.find('.chart').exists()).toBe(false);
    expect(wrapper.get('.summary').text()).toBe('Total: 1240 orders');
    await wrapper.get('a[href="/"]').trigger('click');
    await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/'));
    await flushPromises();
    expect(wrapper.get('h2').text()).toBe('Home');
  });
});
