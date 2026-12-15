import { defineStore } from 'pinia';

// TODO: load the courses through the API with a status the screens can show,
// and let the course page find a course by its id.
export const useCoursesStore = defineStore('courses', {
  state: () => ({
    items: [],
    status: 'idle',
  }),
});
