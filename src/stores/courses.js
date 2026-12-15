import { defineStore } from 'pinia';
import { fetchCourses } from '../api.js';

export const useCoursesStore = defineStore('courses', {
  state: () => ({
    items: [],
    status: 'idle',
  }),
  getters: {
    byId: (state) => (id) => state.items.find((course) => course.id === id) ?? null,
  },
  actions: {
    async load() {
      if (this.status === 'loading') {
        return;
      }
      this.status = 'loading';
      try {
        this.items = await fetchCourses();
        this.status = 'ready';
      } catch {
        this.status = 'error';
      }
    },
  },
});
