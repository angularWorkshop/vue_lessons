// TODO: the counter, the filtered list, editing and removing get out of sync with the tasks. Reproduce each report, then fix the cause.
import { ref, watch } from 'vue';

export function useTasks(initial) {
  const tasks = ref(initial.map((task) => ({ ...task })));
  const filter = ref('all');
  let nextId = Math.max(0, ...initial.map((task) => task.id)) + 1;

  const left = ref(tasks.value.filter((task) => !task.done).length);

  const visible = ref(tasks.value);
  watch(filter, (value) => {
    if (value === 'active') visible.value = tasks.value.filter((task) => !task.done);
    else if (value === 'done') visible.value = tasks.value.filter((task) => task.done);
    else visible.value = tasks.value;
  });

  function find(id) {
    return tasks.value.find((task) => task.id === id);
  }

  function add(title) {
    tasks.value.push({ id: nextId, title, done: false });
    nextId += 1;
    left.value += 1;
  }

  function toggle(id) {
    const task = find(id);
    task.done = !task.done;
  }

  function remove(index) {
    tasks.value.splice(index, 1);
  }

  function rename(id, title) {
    const text = title.trim();
    if (text) find(id).title = text;
  }

  return { tasks, filter, left, visible, add, toggle, remove, rename };
}
