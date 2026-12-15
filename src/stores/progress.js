import { defineStore } from 'pinia';

// TODO: the course page marks lessons as done and undone; both pages show a percent per course.
export const useProgressStore = defineStore('progress', {
  state: () => ({
    done: {},
  }),
});
