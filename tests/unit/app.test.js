import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp, defineComponent, h } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';
import { createPinia, setActivePinia } from 'pinia';
import { resetApi } from '../../src/api.js';
import { clearLog, getLogEntries, logger } from '../../src/logger.js';
import { installMonitoring, resetAppError, useAppError } from '../../src/monitoring.js';
import { useSessionStore } from '../../src/stores/session.js';

function quietConsole() {
  return {
    info: vi.spyOn(console, 'info').mockImplementation(() => {}),
    warn: vi.spyOn(console, 'warn').mockImplementation(() => {}),
    error: vi.spyOn(console, 'error').mockImplementation(() => {}),
  };
}

let consoleSpies;

beforeEach(() => {
  consoleSpies = quietConsole();
  clearLog();
  resetAppError();
  resetApi();
  setActivePinia(createPinia());
});

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('logger', () => {
  it('keeps an entry and writes it to the console of the same level', () => {
    logger.warn('Slow response', { ms: 4000 });
    expect(getLogEntries()).toEqual([{ level: 'warn', message: 'Slow response', details: { ms: 4000 } }]);
    expect(consoleSpies.warn).toHaveBeenCalledWith('[platform] Slow response', { ms: 4000 });
  });

  it('hides secrets at any depth and leaves the original details untouched', () => {
    const details = { email: 'a@b.c', password: 'p', session: { accessToken: 'abc', Authorization: 'Bearer abc' } };
    logger.info('Debug', details);
    expect(getLogEntries()[0].details).toEqual({
      email: 'a@b.c',
      password: '[hidden]',
      session: { accessToken: '[hidden]', Authorization: '[hidden]' },
    });
    expect(details.session.accessToken).toBe('abc');
    expect(JSON.stringify(consoleSpies.info.mock.calls)).not.toContain('abc');
  });

  it('keeps only the last 50 entries', () => {
    for (let index = 1; index <= 55; index += 1) {
      logger.info(`Event ${index}`);
    }
    const entries = getLogEntries();
    expect(entries).toHaveLength(50);
    expect(entries[0].message).toBe('Event 6');
    expect(entries[49].message).toBe('Event 55');
  });

  it('returns a copy of the entries and clears them on clearLog', () => {
    logger.error('Boom');
    getLogEntries().push({ level: 'info', message: 'fake', details: {} });
    expect(getLogEntries()).toHaveLength(1);
    clearLog();
    expect(getLogEntries()).toEqual([]);
  });
});

describe('monitoring', () => {
  it('logs a component error with the component name and shows a message instead of crashing', async () => {
    const Broken = defineComponent({
      __name: 'BrokenButton',
      setup() {
        return () => h('button', { class: 'broken', onClick: () => { throw new Error('price is undefined'); } }, 'Buy');
      },
    });
    const app = createApp(Broken);
    installMonitoring(app, createRouter({ history: createMemoryHistory(), routes: [] }));
    const root = document.createElement('div');
    document.body.append(root);
    app.mount(root);
    root.querySelector('.broken').click();
    const entry = getLogEntries().find((item) => item.message === 'Component error');
    expect(entry.level).toBe('error');
    expect(entry.details.component).toBe('BrokenButton');
    expect(entry.details.message).toBe('price is undefined');
    expect(useAppError().value).toBe('Something went wrong. Reload the page.');
    app.unmount();
  });

});

describe('session logging', () => {
  it('logs a failed sign-in with the email and without the password', async () => {
    await useSessionStore().login('  anna@example.com ', 'my-secret-password');
    const entry = getLogEntries().find((item) => item.message === 'Sign-in failed');
    expect(entry.level).toBe('warn');
    expect(entry.details.email).toBe('anna@example.com');
    expect(JSON.stringify(getLogEntries())).not.toContain('my-secret-password');
  });

  it('logs a successful sign-in', async () => {
    await useSessionStore().login('anna@example.com', 'vue-2026');
    expect(getLogEntries()).toEqual([
      { level: 'info', message: 'Signed in', details: { email: 'anna@example.com' } },
    ]);
  });
});
