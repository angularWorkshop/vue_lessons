// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import App from '../../src/App.vue';
import { isBrowser, readTheme, readViewportWidth, saveTheme } from '../../src/browser.js';

describe('browser access on the server', () => {
  it('runs in an environment without window', () => {
    expect(typeof window).toBe('undefined');
    expect(isBrowser()).toBe(false);
  });

  it('answers with safe defaults without window', () => {
    expect(readTheme()).toBe('light');
    expect(readViewportWidth()).toBe(null);
    expect(() => saveTheme('dark')).not.toThrow();
  });

  it('renders the app to HTML without window', async () => {
    const html = await renderToString(createSSRApp(App));
    expect(html).toContain('Theme: light');
    expect(html).toContain('Width: unknown');
    expect(html).toContain('theme-light');
  });
});
