import { describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import App from '../../src/App.vue';
import { config, createConfig } from '../../src/config.js';
import { createLogger } from '../../src/logger.js';

function fakeSink() {
  return { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() };
}

describe('runtime config', () => {
  it('reads the values from env', () => {
    const result = createConfig({
      MODE: 'production',
      VITE_API_URL: 'https://api.shop.test/',
      VITE_APP_NAME: 'Shop admin',
      VITE_LOG_LEVEL: 'info',
    });
    expect(result.apiBaseUrl).toBe('https://api.shop.test');
    expect(result.appName).toBe('Shop admin');
    expect(result.environment).toBe('production');
    expect(result.logLevel).toBe('info');
  });

  it('uses defaults for an empty env', () => {
    expect({ ...createConfig({}) }).toEqual({
      apiBaseUrl: '/api',
      appName: 'Vue Platform',
      environment: 'development',
      logLevel: 'debug',
    });
  });

  it('picks the log level by environment when the given one is unknown', () => {
    expect(createConfig({ MODE: 'production', VITE_LOG_LEVEL: 'loud' }).logLevel).toBe('warn');
    expect(createConfig({ MODE: 'production' }).logLevel).toBe('warn');
    expect(createConfig({ MODE: 'development', VITE_LOG_LEVEL: 'loud' }).logLevel).toBe('debug');
  });

  it('keeps only the known fields and never copies other env values', () => {
    const result = createConfig({ VITE_API_URL: '/api', VITE_PAYMENT_SECRET: 'sk-live-999', DB_PASSWORD: 'qwerty' });
    expect(Object.keys(result).sort()).toEqual(['apiBaseUrl', 'appName', 'environment', 'logLevel']);
    expect(JSON.stringify(result)).not.toContain('sk-live-999');
    expect(JSON.stringify(result)).not.toContain('qwerty');
  });

  it('returns a config that cannot be changed at runtime', () => {
    const result = createConfig({ VITE_API_URL: '/api' });
    expect(() => {
      result.apiBaseUrl = 'https://evil.test';
    }).toThrow();
    expect(result.apiBaseUrl).toBe('/api');
  });

  it('rejects an API address that is neither a path nor an http(s) URL', () => {
    expect(() => createConfig({ VITE_API_URL: 'api.shop.test' })).toThrow('VITE_API_URL');
    expect(() => createConfig({ VITE_API_URL: 'ftp://files.test' })).toThrow('VITE_API_URL');
  });

  it('builds the shared config from the Vite env of the app', () => {
    expect(config.environment).toBe('test');
    expect(config.appName).toBe('Shop admin');
    expect(Object.isFrozen(config)).toBe(true);
  });
});

describe('client logger', () => {
  it('writes to the matching sink method with the app name in front', () => {
    const sink = fakeSink();
    const logger = createLogger({ appName: 'Shop', logLevel: 'debug' }, sink);
    logger.info('Signed in', { user: 'anna' });
    logger.error('Payment failed');
    expect(sink.info).toHaveBeenCalledWith('[Shop] Signed in', { user: 'anna' });
    expect(sink.error).toHaveBeenCalledWith('[Shop] Payment failed', {});
  });

  it('skips messages below the configured level', () => {
    const sink = fakeSink();
    const logger = createLogger({ appName: 'Shop', logLevel: 'warn' }, sink);
    logger.debug('cache hit');
    logger.info('page opened');
    logger.warn('slow response');
    logger.error('request failed');
    expect(sink.debug).not.toHaveBeenCalled();
    expect(sink.info).not.toHaveBeenCalled();
    expect(sink.warn).toHaveBeenCalledTimes(1);
    expect(sink.error).toHaveBeenCalledTimes(1);
  });

  it('hides secret values, also nested ones, without changing the original details', () => {
    const sink = fakeSink();
    const logger = createLogger({ appName: 'Shop', logLevel: 'debug' }, sink);
    const details = { cartId: 'c-1', Authorization: 'Bearer abc', user: { email: 'a@b.c', accessToken: 'abc', password: 'p' } };
    logger.warn('Retrying', details);
    expect(sink.warn).toHaveBeenCalledWith('[Shop] Retrying', {
      cartId: 'c-1',
      Authorization: '[hidden]',
      user: { email: 'a@b.c', accessToken: '[hidden]', password: '[hidden]' },
    });
    expect(details.user.accessToken).toBe('abc');
    expect(details.Authorization).toBe('Bearer abc');
  });
});

describe('screen', () => {
  it('shows the config and logs events without tokens', async () => {
    const wrapper = mount(App);
    expect(wrapper.get('.app-name').text()).toBe('Shop admin');
    expect(wrapper.get('.environment').text()).toBe('Environment: test');
    expect(wrapper.get('.api').text()).toBe('API: /api');
    await wrapper.get('button.checkout').trigger('click');
    await wrapper.get('button.fail').trigger('click');
    const entries = wrapper.findAll('.log-entry');
    expect(entries).toHaveLength(2);
    expect(entries[0].text()).toContain('[Shop admin] Checkout started');
    expect(entries[1].classes()).toContain('error');
    expect(wrapper.text()).not.toContain('tok-123');
  });
});
