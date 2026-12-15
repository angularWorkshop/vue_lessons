import { courses } from './data/courses.js';

const DEMO_EMAIL = 'anna@example.com';
const DEMO_PASSWORD = 'vue-2026';

let latency = 0;
let coursesFailing = false;
let courseRequests = 0;

function wait() {
  if (latency === 0) {
    return Promise.resolve();
  }
  return new Promise((resolve) => setTimeout(resolve, latency));
}

export function setLatency(ms) {
  latency = ms;
}

export function setCoursesFailing(value) {
  coursesFailing = value;
}

export function getCourseRequests() {
  return courseRequests;
}

export function resetApi() {
  latency = 0;
  coursesFailing = false;
  courseRequests = 0;
}

export async function login(email, password) {
  await wait();
  if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
    throw new Error('401 Unauthorized');
  }
  return { name: 'Anna', email };
}

export async function fetchCourses() {
  courseRequests += 1;
  await wait();
  if (coursesFailing) {
    throw new Error('500 Server Error');
  }
  return courses.map((course) => ({
    ...course,
    lessons: course.lessons.map((lesson) => ({ ...lesson })),
  }));
}
