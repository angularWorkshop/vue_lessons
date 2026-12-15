import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import App from '../../src/App.vue';

// TODO: replace fetch with a mock and walk through the screen like a user: sign in, see the orders, filter them.
// tests/check/mutants.test.js runs these tests against the real code and against every broken copy in tests/mutants/.

describe('login and orders flow', () => {
  it.todo('request to /api/login');
  it.todo('after login');
  it.todo('failed login');
  it.todo('filter');
});
