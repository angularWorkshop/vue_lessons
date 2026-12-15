import { createMemoryHistory, createRouter } from 'vue-router';
import WorkspaceLayout from './WorkspaceLayout.vue';
import QueueView from './QueueView.vue';
import EditorView from './EditorView.vue';

// TODO: the layout has no pages inside it yet. The queue and the editor of one operation
// should open inside the layout, and an unknown address should lead back to the queue.
export const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: '/',
      component: WorkspaceLayout,
      children: [],
    },
  ],
});
