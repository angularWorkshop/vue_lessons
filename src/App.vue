<script setup>
import { reactive } from 'vue';
import { commentsBoardSeed } from './comments-board-seed.js';

const board = reactive({
  ...commentsBoardSeed,
});

function toggleFilter() {
  board.showAll = !board.showAll;
}

function visibleComments() {
  return board.showAll
    ? board.comments
    : board.comments.filter(comment => comment.status === 'published');
}

function removeComment(id) {
  board.comments = board.comments.filter(comment => comment.id !== id);
}

// TODO: one row for every comment from visibleComments(), and each row's «Удалить»
// removes its own comment. When nothing is visible, only «Комментариев нет» stays.
</script>

<template>
  <section class="comments-board">
    <h1>Comments</h1>
    <button type="button" class="filter-toggle" @click="toggleFilter">{{ board.showAll ? 'Показать опубликованные' : 'Показать все' }}</button>
    <p>Фильтр: {{ board.showAll ? 'all' : 'published' }}</p>
    <ul>
      <li class="comment">
        <span class="comment-text">{{ board.comments[0].author }} — {{ board.comments[0].text }}</span>
        <button type="button" class="remove">Удалить</button>
      </li>
    </ul>
    <p class="empty">Комментариев нет</p>
  </section>
</template>

<style scoped>
.comments-board {
  min-height: 100vh;
  padding: 32px;
  display: grid;
  gap: 12px;
  align-content: start;
  background: linear-gradient(180deg, #ecfccb 0%, #ffffff 100%);
  color: #365314;
  font-family: Arial, sans-serif;
}

button {
  justify-self: start;
  border: 0;
  border-radius: 999px;
  padding: 10px 14px;
  background: #65a30d;
  color: white;
  font-weight: 700;
}

ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 8px;
}

.comment {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 12px;
  background: white;
}

.remove {
  padding: 6px 10px;
  background: #3f6212;
}
</style>
