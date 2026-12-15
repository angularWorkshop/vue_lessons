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
    publishedCount: (state) => state.posts.filter((post) => post.status === 'published').length,
  },
  actions: {
    async setStatus(id, status) {
      const post = this.posts.find((item) => item.id === id);
      if (!post || post.status === status || this.pending.includes(id)) return;

      const previous = post.status;
      post.status = status;
      this.pending.push(id);
      this.error = '';

      try {
        await saveStatus(id, status);
      } catch (error) {
        post.status = previous;
        this.error = `Could not save "${post.title}": ${error.message}`;
      } finally {
        this.pending = this.pending.filter((item) => item !== id);
      }
    },
  },
});
