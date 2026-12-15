<script setup>
import { reactive } from 'vue';
import { reorderBoardSeed } from './reorder-board-seed.js';

const board = reactive({
  ...reorderBoardSeed,
});

function moveLastToFirst() {
  const nextTasks = [...board.tasks];
  const lastTask = nextTasks.pop();
  nextTasks.unshift(lastTask);
  board.tasks = nextTasks;
}

function swap(from, to) {
  const nextTasks = [...board.tasks];
  [nextTasks[from], nextTasks[to]] = [nextTasks[to], nextTasks[from]];
  board.tasks = nextTasks;
}

function moveUp(id) {
  const position = board.tasks.findIndex(task => task.id === id);
  if (position > 0) {
    swap(position, position - 1);
  }
}

function moveDown(id) {
  const position = board.tasks.findIndex(task => task.id === id);
  if (position !== -1 && position < board.tasks.length - 1) {
    swap(position, position + 1);
  }
}
</script>

<template>
  <section class="reorder-board">
    <h1>Priority Board</h1>
    <button type="button" class="move-last" @click="moveLastToFirst">Move last to first</button>
    <ol>
      <li v-for="(task, index) in board.tasks" :key="task.id" class="task">
        <span class="position">{{ index + 1 }}.</span>
        <span class="title">{{ task.title }}</span>
        <input class="note" type="text" placeholder="Note" />
        <button type="button" class="up" :disabled="index === 0" @click="moveUp(task.id)">Up</button>
        <button
          type="button"
          class="down"
          :disabled="index === board.tasks.length - 1"
          @click="moveDown(task.id)"
        >
          Down
        </button>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.reorder-board {
  min-height: 100vh;
  padding: 32px;
  display: grid;
  gap: 12px;
  align-content: start;
  background: linear-gradient(180deg, #fee2e2 0%, #ffffff 100%);
  color: #7f1d1d;
  font-family: Arial, sans-serif;
}

button {
  justify-self: start;
  border: 0;
  border-radius: 999px;
  padding: 10px 14px;
  background: #dc2626;
  color: white;
  font-weight: 700;
}

button:disabled {
  opacity: 0.4;
}

ol {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 8px;
}

.task {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: 12px;
  background: white;
}

.title {
  min-width: 80px;
  font-weight: 700;
}

.task button {
  padding: 6px 10px;
}
</style>
