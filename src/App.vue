<script setup lang="ts">
import { onMounted } from 'vue';
import { fetchAuthors, fetchCourses } from './api';
import { useCollection } from './useCollection';

const courses = useCollection(fetchCourses);
const authors = useCollection(fetchAuthors);

const { items: courseItems, status: courseStatus, count: courseCount } = courses;
const { items: authorItems, status: authorStatus, error: authorError } = authors;

onMounted(() => {
  courses.load();
  authors.load();
});
</script>

<template>
  <main class="screen">
    <section class="panel stack courses">
      <p class="course-status">Courses: {{ courseStatus }}</p>
      <ul>
        <li v-for="course in courseItems" :key="course.id" class="course row">
          <span>{{ course.title }} ({{ course.lessons }} lessons)</span>
          <button type="button" class="remove" @click="courses.remove(course.id)">Remove</button>
        </li>
      </ul>
      <p class="course-count">Total: {{ courseCount }}</p>
    </section>
    <section class="panel stack authors">
      <p class="author-status">Authors: {{ authorStatus }}</p>
      <p v-if="authorError" class="author-error">
        {{ authorError }}
        <button type="button" class="retry" @click="authors.load()">Retry</button>
      </p>
      <ul>
        <li v-for="author in authorItems" :key="author.id" class="author">{{ author.name }}</li>
      </ul>
    </section>
  </main>
</template>

<style scoped>:global(body) {
  margin: 0;
}

.screen {
  min-height: 100vh;
  padding: 32px;
  display: grid;
  gap: 16px;
  align-content: start;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  color: #0f172a;
  font-family: Arial, sans-serif;
}

.panel {
  padding: 18px;
  border-radius: 18px;
  background: white;
  border: 1px solid #dbeafe;
}

.stack {
  display: grid;
  gap: 12px;
}

.row {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

button,
input,
select {
  font: inherit;
}

button {
  border: 0;
  border-radius: 12px;
  padding: 10px 14px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

button[disabled] {
  opacity: 0.55;
  cursor: not-allowed;
}

input,
select {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #cbd5e1;
}

ul {
  margin: 0;
  padding-left: 20px;
}
</style>