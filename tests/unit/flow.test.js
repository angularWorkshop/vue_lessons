import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import App from '../../src/App.vue';

function reply(body, status = 200) {
  return Promise.resolve({ ok: status < 400, status, json: () => Promise.resolve(body) });
}

const orders = [
  { id: 1, title: 'Lamp', status: 'open' },
  { id: 2, title: 'Chair', status: 'closed' },
];

let fetchMock;

beforeEach(() => {
  fetchMock = vi.fn((url) => {
    if (url === '/api/login') return reply({ name: 'Tester' });
    if (url === '/api/orders') return reply(orders);
    return reply({}, 404);
  });
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

async function signIn(wrapper, email = 'tester@example.com', password = 'pass') {
  await wrapper.get('.email').setValue(email);
  await wrapper.get('.password').setValue(password);
  await wrapper.get('.login').trigger('submit');
  await flushPromises();
}

describe('login and orders flow', () => {
  it('sends the email and password to /api/login', async () => {
    const wrapper = mount(App);
    await signIn(wrapper, '  tester@example.com ', 'pass');
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe('/api/login');
    expect(options.method).toBe('POST');
    expect(JSON.parse(options.body)).toEqual({ email: 'tester@example.com', password: 'pass' });
  });

  it('greets the user and shows the orders after login', async () => {
    const wrapper = mount(App);
    await signIn(wrapper);
    expect(wrapper.find('.login').exists()).toBe(false);
    expect(wrapper.get('.greeting').text()).toBe('Hello, Tester');
    expect(wrapper.findAll('.order').map((li) => li.text())).toEqual(['Lamp', 'Chair']);
  });

  it('shows an error and stays on the form when login fails', async () => {
    fetchMock.mockImplementation(() => reply({}, 401));
    const wrapper = mount(App);
    await signIn(wrapper);
    expect(wrapper.get('.error').text()).toBe('Wrong email or password');
    expect(wrapper.find('.greeting').exists()).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('filters orders by status', async () => {
    const wrapper = mount(App);
    await signIn(wrapper);
    await wrapper.get('.status-filter').setValue('closed');
    expect(wrapper.findAll('.order').map((li) => li.text())).toEqual(['Chair']);
    await wrapper.get('.status-filter').setValue('all');
    expect(wrapper.findAll('.order')).toHaveLength(2);
  });

  it('shows an error when the orders fail to load', async () => {
    fetchMock.mockImplementation((url) => (url === '/api/login' ? reply({ name: 'Tester' }) : reply({}, 500)));
    const wrapper = mount(App);
    await signIn(wrapper);
    expect(wrapper.get('.greeting').text()).toBe('Hello, Tester');
    expect(wrapper.get('.error').text()).toBe('Could not load orders');
  });
});
