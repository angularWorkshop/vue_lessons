import { computed, ref } from 'vue';

export function useTasks(initial) {
  const tasks = ref(initial.map((task) => ({ ...task })));
  const filter = ref('all');
  let nextId = Math.max(0, ...initial.map((task) => task.id)) + 1;

  const left = computed(() => tasks.value.filter((task) => !task.done).length);

  const visible = computed(() => {
    if (filter.value === 'active') return tasks.value.filter((task) => !task.done);
    if (filter.value === 'done') return tasks.value.filter((task) => task.done);
    return tasks.value;
  });

  function find(id) {
    return tasks.value.find((task) => task.id === id);
  }

  function add(title) {
    const text = title.trim();
    if (!text) return;
    tasks.value.push({ id: nextId, title: text, done: false });
    nextId += 1;
  }

  function toggle(id) {
    const task = find(id);
    task.done = !task.done;
  }

  function remove(id) {
    tasks.value = tasks.value.filter((task) => task.id !== id);
  }

  function rename(id, title) {
    const text = title.trim();
    if (text) find(id).title = text;
  }

  return { tasks, filter, left, visible, add, toggle, remove, rename };
}
