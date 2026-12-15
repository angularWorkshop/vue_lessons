import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from 'vue';
import { createPinia, setActivePinia } from 'pinia';

const state = { loads: [], failCourses: false };

function trackLoads(path, name) {
  vi.doMock(path, async (importOriginal) => {
    state.loads.push(name);
    if (name === 'courses' && state.failCourses) {
      throw new Error('Failed to fetch dynamically imported module');
    }
    return importOriginal();
  });
}

async function setup() {
  const { router } = await import('../../src/router.js');
  const { useSessionStore } = await import('../../src/stores/session.js');
  const monitoring = await import('../../src/monitoring.js');
  const { getLogEntries } = await import('../../src/logger.js');
  monitoring.installMonitoring(createApp({ render: () => null }), router);
  await router.push('/login');
  return { router, session: useSessionStore(), monitoring, getLogEntries };
}

describe('lazy pages', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.spyOn(console, 'info').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
    state.loads.length = 0;
    state.failCourses = false;
    setActivePinia(createPinia());
    trackLoads('../../src/views/CoursesView.vue', 'courses');
    trackLoads('../../src/views/CourseView.vue', 'course');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('opens the sign-in page without loading the course pages', async () => {
    const { router } = await setup();
    expect(router.currentRoute.value.path).toBe('/login');
    expect(state.loads).toEqual([]);
  });

  it('loads the course list after sign-in and a course page only when it is opened', async () => {
    const { router, session } = await setup();
    await session.login('anna@example.com', 'vue-2026');
    await router.push('/courses');
    expect(router.currentRoute.value.path).toBe('/courses');
    expect(state.loads).toEqual(['courses']);
    await router.push('/courses/pinia');
    expect(state.loads).toEqual(['courses', 'course']);
  });

  it('logs a failed page load with its address and keeps the current page', async () => {
    state.failCourses = true;
    const { router, session, monitoring, getLogEntries } = await setup();
    await session.login('anna@example.com', 'vue-2026');
    await router.push('/courses').catch(() => {});
    expect(router.currentRoute.value.path).toBe('/login');
    const entry = getLogEntries().find((item) => item.message === 'Navigation failed');
    expect(entry.level).toBe('error');
    expect(entry.details.to).toBe('/courses');
    expect(monitoring.useAppError().value).toBe('Could not open the page. Check the connection and try again.');
  });
});
