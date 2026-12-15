import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import App from '../../src/App.vue';
import { router } from '../../src/router.js';
import { courses as courseData } from '../../src/data/courses.js';
import { getCourseRequests, resetApi, setCoursesFailing } from '../../src/api.js';
import { useSessionStore } from '../../src/stores/session.js';
import { useProgressStore } from '../../src/stores/progress.js';
import { useCoursesStore } from '../../src/stores/courses.js';

let pinia;
const mounted = [];

beforeAll(async () => {
  // The course page is a lazy route: load its module once so navigation in tests is not slowed by the first import.
  await import('../../src/views/CourseView.vue');
});

afterEach(() => {
  mounted.splice(0).forEach((wrapper) => wrapper.unmount());
});

async function openAt(path) {
  await router.push(path);
  await router.isReady();
  const wrapper = mount(App, { global: { plugins: [pinia, router] } });
  mounted.push(wrapper);
  await flushPromises();
  return wrapper;
}

async function signIn(wrapper, email = 'anna@example.com', password = 'vue-2026') {
  await wrapper.get('input.email').setValue(email);
  await wrapper.get('input.password').setValue(password);
  await wrapper.get('form.login-form').trigger('submit');
  await flushPromises();
}

describe('session store', () => {
  beforeEach(() => {
    resetApi();
    pinia = createPinia();
    setActivePinia(pinia);
  });

  it('signs in with a trimmed email and the right password', async () => {
    const session = useSessionStore();
    expect(session.isSignedIn).toBe(false);
    await session.login('  anna@example.com ', 'vue-2026');
    expect(session.isSignedIn).toBe(true);
    expect(session.user.name).toBe('Anna');
    expect(session.error).toBe(null);
  });

  it('keeps the user signed out on a wrong password and clears the error on the next success', async () => {
    const session = useSessionStore();
    await session.login('anna@example.com', 'wrong');
    expect(session.isSignedIn).toBe(false);
    expect(session.error).toBe('Wrong email or password');
    await session.login('anna@example.com', 'vue-2026');
    expect(session.isSignedIn).toBe(true);
    expect(session.error).toBe(null);
  });

  it('is pending only while the sign-in request runs', async () => {
    const session = useSessionStore();
    const request = session.login('anna@example.com', 'wrong');
    expect(session.pending).toBe(true);
    await request;
    expect(session.pending).toBe(false);
  });
});

describe('progress store', () => {
  beforeEach(() => {
    pinia = createPinia();
    setActivePinia(pinia);
  });

  it('marks a lesson as done and back', () => {
    const progress = useProgressStore();
    expect(progress.isDone('vue-basics', 'reactivity')).toBe(false);
    progress.toggle('vue-basics', 'reactivity');
    expect(progress.isDone('vue-basics', 'reactivity')).toBe(true);
    progress.toggle('vue-basics', 'reactivity');
    expect(progress.isDone('vue-basics', 'reactivity')).toBe(false);
  });

  it('counts a rounded percent per course', () => {
    const progress = useProgressStore();
    const [basics, routerCourse, piniaCourse] = courseData;
    progress.toggle('vue-basics', 'templates');
    progress.toggle('pinia', 'state');
    progress.toggle('pinia', 'getters');
    progress.toggle('pinia', 'actions');
    expect(progress.percent(basics)).toBe(33);
    expect(progress.percent(routerCourse)).toBe(0);
    expect(progress.percent(piniaCourse)).toBe(75);
  });
});

describe('courses store', () => {
  beforeEach(() => {
    resetApi();
    pinia = createPinia();
    setActivePinia(pinia);
  });

  it('loads the courses once even when asked twice at the same time', async () => {
    const courses = useCoursesStore();
    expect(courses.status).toBe('idle');
    const first = courses.load();
    const second = courses.load();
    expect(courses.status).toBe('loading');
    await Promise.all([first, second]);
    expect(courses.status).toBe('ready');
    expect(courses.items.map((course) => course.title)).toEqual(['Vue basics', 'Vue Router', 'Pinia']);
    expect(courses.byId('router').lessons).toHaveLength(2);
    expect(courses.byId('nope')).toBe(null);
    expect(getCourseRequests()).toBe(1);
  });

  it('reports a failed load and loads again on retry', async () => {
    const courses = useCoursesStore();
    setCoursesFailing(true);
    await courses.load();
    expect(courses.status).toBe('error');
    expect(courses.items).toEqual([]);
    setCoursesFailing(false);
    await courses.load();
    expect(courses.status).toBe('ready');
    expect(courses.items).toHaveLength(3);
  });
});

describe('routes and the full user flow', () => {
  beforeEach(async () => {
    resetApi();
    pinia = createPinia();
    setActivePinia(pinia);
    await router.push('/login');
  });

  it('sends a guest to the sign-in page and remembers where they were going', async () => {
    await router.push('/courses');
    expect(router.currentRoute.value.fullPath).toBe('/login?redirect=/courses');
    await router.push('/courses/pinia');
    expect(router.currentRoute.value.path).toBe('/login');
    expect(router.currentRoute.value.query.redirect).toBe('/courses/pinia');
  });

  it('sends a signed-in user from the sign-in page and from the root to the courses', async () => {
    await useSessionStore().login('anna@example.com', 'vue-2026');
    await router.push('/courses/pinia');
    expect(router.currentRoute.value.path).toBe('/courses/pinia');
    await router.push('/login');
    expect(router.currentRoute.value.path).toBe('/courses');
    await router.push('/');
    expect(router.currentRoute.value.path).toBe('/courses');
  });

  it('walks from sign-in to a finished lesson and shows the progress in the list', async () => {
    const wrapper = await openAt('/');
    expect(router.currentRoute.value.path).toBe('/login');
    await signIn(wrapper, 'anna@example.com', 'wrong');
    expect(wrapper.get('.error').text()).toBe('Wrong email or password');
    await signIn(wrapper);
    expect(router.currentRoute.value.path).toBe('/courses');
    expect(wrapper.get('.user').text()).toBe('Signed in as Anna');
    expect(wrapper.findAll('.course .open').map((link) => link.text())).toEqual(['Vue basics', 'Vue Router', 'Pinia']);
    expect(wrapper.findAll('.course .percent').map((cell) => cell.text())).toEqual(['0%', '0%', '0%']);

    await wrapper.findAll('.course .open')[0].trigger('click');
    await flushPromises();
    expect(router.currentRoute.value.path).toBe('/courses/vue-basics');
    expect(wrapper.get('h2').text()).toBe('Vue basics');
    await wrapper.findAll('input.done')[1].setValue(true);
    expect(wrapper.get('.percent').text()).toBe('Progress: 33%');

    await wrapper.get('a.back').trigger('click');
    await flushPromises();
    expect(wrapper.findAll('.course .percent')[0].text()).toBe('33%');
  });

  it('returns to the requested course after sign-in', async () => {
    const wrapper = await openAt('/courses/router');
    await signIn(wrapper);
    expect(router.currentRoute.value.path).toBe('/courses/router');
    expect(wrapper.get('h2').text()).toBe('Vue Router');
    expect(wrapper.findAll('.lesson')).toHaveLength(2);
  });

  it('shows an error for the course list and recovers on Retry', async () => {
    setCoursesFailing(true);
    const wrapper = await openAt('/login');
    await signIn(wrapper);
    expect(wrapper.get('.error').text()).toBe('Could not load courses');
    expect(wrapper.findAll('.course')).toHaveLength(0);
    setCoursesFailing(false);
    await wrapper.get('button.retry').trigger('click');
    await flushPromises();
    expect(wrapper.findAll('.course')).toHaveLength(3);
  });

  it('signs out, forgets the progress and protects the courses again', async () => {
    const wrapper = await openAt('/courses/vue-basics');
    await signIn(wrapper);
    await wrapper.findAll('input.done')[0].setValue(true);
    await wrapper.get('button.logout').trigger('click');
    await flushPromises();
    expect(router.currentRoute.value.path).toBe('/login');
    expect(wrapper.find('.user').exists()).toBe(false);
    expect(useProgressStore().isDone('vue-basics', 'templates')).toBe(false);
    await router.push('/courses');
    expect(router.currentRoute.value.path).toBe('/login');
  });
});
