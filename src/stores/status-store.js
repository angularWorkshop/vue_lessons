import { defineStore } from 'pinia';
import { saveStatus } from '../status-api.js';

export const useStatusStore = defineStore('status', {
  state: () => ({
    posts: [
      { id: 'p1', title: 'Release notes', status: 'draft' },
      { id: 'p2', title: 'Roadmap', status: 'published' },
    ],
    pending: [],
    error: '',
  }),
  getters: {
    // TODO: count the published posts for the "Published: N" line.
  },
  actions: {
    // TODO: show the new status right away, keep it on success and roll it back on failure.
    async setStatus(id, status) {
      const post = this.posts.find((item) => item.id === id);
      await saveStatus(id, status);
      post.status = status;
    },
  },
});
