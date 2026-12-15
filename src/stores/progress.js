import { defineStore } from 'pinia';

export const useProgressStore = defineStore('progress', {
  state: () => ({
    done: {},
  }),
  getters: {
    isDone: (state) => (courseId, lessonId) => (state.done[courseId] ?? []).includes(lessonId),
    percent: (state) => (course) => {
      const doneCount = (state.done[course.id] ?? []).length;
      return Math.round((doneCount / course.lessons.length) * 100);
    },
  },
  actions: {
    toggle(courseId, lessonId) {
      const current = this.done[courseId] ?? [];
      this.done[courseId] = current.includes(lessonId)
        ? current.filter((id) => id !== lessonId)
        : [...current, lessonId];
    },
  },
});
