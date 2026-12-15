import { beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { createPinia, setActivePinia } from 'pinia';
import { STORAGE_KEY, persistUi, useUiStore } from '../../src/stores/ui-store.js';

beforeEach(() => {
  localStorage.clear();
  setActivePinia(createPinia());
  document.body.innerHTML = '';
});

function saved() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY));
}

async function boot() {
  vi.resetModules();
  document.body.innerHTML = '<div id="app"></div>';
  await import('../../src/main.js');
  return document.querySelector('#app');
}

describe('restore', () => {
  it('keeps the default for a field that was not saved', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme: 'dark' }));
    const ui = useUiStore();
    ui.restore();
    expect(ui.theme).toBe('dark');
    expect(ui.density).toBe('comfortable');
  });

  it('brings back saved theme and density', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme: 'dark', density: 'compact' }));
    const ui = useUiStore();
    ui.restore();
    expect(ui.theme).toBe('dark');
    expect(ui.density).toBe('compact');
  });

  it('keeps the defaults when the saved value is not JSON', () => {
    localStorage.setItem(STORAGE_KEY, '{theme: dark');
    const ui = useUiStore();
    expect(() => ui.restore()).not.toThrow();
    expect(ui.theme).toBe('light');
    expect(ui.density).toBe('comfortable');
  });

  it('skips unknown values and keeps the known ones', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme: 'purple', density: 'compact' }));
    const ui = useUiStore();
    ui.restore();
    expect(ui.theme).toBe('light');
    expect(ui.density).toBe('compact');
  });
});

describe('persistUi', () => {
  it('saves theme and density after an action', () => {
    const ui = useUiStore();
    persistUi(ui);
    ui.toggleTheme();
    expect(saved()).toEqual({ theme: 'dark', density: 'comfortable' });
    ui.setDensity('compact');
    expect(saved()).toEqual({ theme: 'dark', density: 'compact' });
  });

  it('saves a change made with $patch and a reset', () => {
    const ui = useUiStore();
    persistUi(ui);
    ui.$patch({ theme: 'dark', density: 'compact' });
    expect(saved()).toEqual({ theme: 'dark', density: 'compact' });
    ui.reset();
    expect(saved()).toEqual({ theme: 'light', density: 'comfortable' });
  });
});

describe('app start', () => {
  it('shows the saved preferences in the very first render', async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme: 'dark', density: 'compact' }));
    const app = await boot();
    expect(app.querySelector('.theme').textContent).toBe('Theme: dark');
    expect(app.querySelector('.density').textContent).toBe('Density: compact');
    expect(app.querySelector('.screen').classList.contains('theme-dark')).toBe(true);
  });

  it('keeps the choice after a reload', async () => {
    let app = await boot();
    app.querySelector('.toggle').click();
    app.querySelector('.compact').click();
    await nextTick();
    expect(app.querySelector('.theme').textContent).toBe('Theme: dark');
    app = await boot();
    expect(app.querySelector('.theme').textContent).toBe('Theme: dark');
    expect(app.querySelector('.density').textContent).toBe('Density: compact');
  });

  it('starts with the defaults when the storage holds garbage', async () => {
    localStorage.setItem(STORAGE_KEY, 'not json');
    const app = await boot();
    expect(app.querySelector('.theme').textContent).toBe('Theme: light');
    expect(app.querySelector('.screen').classList.contains('density-comfortable')).toBe(true);
    app.querySelector('.toggle').click();
    expect(saved()).toEqual({ theme: 'dark', density: 'comfortable' });
  });

  it('writes to storage on a click, not on start', async () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem');
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme: 'dark', density: 'compact' }));
    setItem.mockClear();
    await boot();
    expect(setItem).not.toHaveBeenCalled();
    document.querySelector('#app .reset').click();
    expect(setItem).toHaveBeenCalledWith(STORAGE_KEY, JSON.stringify({ theme: 'light', density: 'comfortable' }));
    setItem.mockRestore();
  });
});
