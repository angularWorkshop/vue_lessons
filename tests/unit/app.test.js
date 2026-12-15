import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { fetchReport } from '../../src/api.js';

vi.mock('../../src/api.js', () => ({ fetchReport: vi.fn() }));

let wrapper;
let pending;

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

async function settle() {
  for (let i = 0; i < 5; i += 1) {
    await flushPromises();
  }
}

async function openReport() {
  wrapper = mount(App, { attachTo: document.body });
  await wrapper.get('.open').trigger('click');
  await flushPromises();
}

beforeEach(() => {
  pending = deferred();
  fetchReport.mockReset();
  fetchReport.mockImplementation(() => pending.promise);
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = '';
});

describe('report modal with Teleport and Suspense', () => {
  it('renders the modal into body, outside the toolbar, and removes it on Close', async () => {
    await openReport();
    const modal = document.body.querySelector('.modal');
    expect(modal).not.toBeNull();
    expect(wrapper.get('.toolbar').element.contains(modal)).toBe(false);
    expect(modal.closest('.modal-backdrop').parentElement).toBe(document.body);

    document.body.querySelector('.close').click();
    await flushPromises();
    expect(document.body.querySelector('.modal')).toBeNull();
  });

  it('shows Loading report… while the report is loading', async () => {
    await openReport();
    expect(document.body.querySelector('.loading')?.textContent).toBe('Loading report…');
    expect(document.body.querySelector('.report-panel')).toBeNull();
    expect(fetchReport).toHaveBeenCalledTimes(1);
    expect(fetchReport).toHaveBeenCalledWith('q4');
  });

  it('shows the loaded report instead of the fallback', async () => {
    await openReport();
    pending.resolve({ title: 'Demo report', items: ['First', 'Second'] });
    await settle();
    expect(document.body.querySelector('.loading')).toBeNull();
    expect(document.body.querySelector('.report-panel h2').textContent).toBe('Demo report');
    const items = [...document.body.querySelectorAll('.report-item')].map((item) => item.textContent);
    expect(items).toEqual(['First', 'Second']);
  });

  it('never shows an empty report panel before the data arrives', async () => {
    await openReport();
    await settle();
    expect(document.body.querySelector('.report-panel')).toBeNull();
    expect(document.body.querySelector('.loading')).not.toBeNull();
  });

  it('shows an error message when loading fails', async () => {
    await openReport();
    pending.reject(new Error('offline'));
    await settle();
    expect(document.body.querySelector('.error')?.textContent).toBe('Could not load the report');
    expect(document.body.querySelector('.loading')).toBeNull();
    expect(document.body.querySelector('.report-panel')).toBeNull();
  });

  it('loads again with a fresh fallback after Close and Open', async () => {
    await openReport();
    pending.reject(new Error('offline'));
    await settle();
    document.body.querySelector('.close').click();
    await flushPromises();

    pending = deferred();
    await wrapper.get('.open').trigger('click');
    await flushPromises();
    expect(document.body.querySelector('.error')).toBeNull();
    expect(document.body.querySelector('.loading')).not.toBeNull();
    expect(fetchReport).toHaveBeenCalledTimes(2);

    pending.resolve({ title: 'Second try', items: [] });
    await settle();
    expect(document.body.querySelector('.report-panel h2').textContent).toBe('Second try');
  });
});
