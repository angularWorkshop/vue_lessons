<script setup>
import { onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { useCoursesStore } from '../stores/courses.js';
import { useProgressStore } from '../stores/progress.js';

const courses = useCoursesStore();
const progress = useProgressStore();

onMounted(() => {
  if (courses.status !== 'ready') {
    courses.load();
  }
});
</script>

<template>
  <h2>My courses</h2>
  <p v-if="courses.status === 'loading'" class="loading">Loading courses...</p>
  <div v-else-if="courses.status === 'error'">
    <p class="error">Could not load courses</p>
    <button type="button" class="retry" @click="courses.load()">Retry</button>
  </div>
  <ul v-else class="courses">
    <li v-for="course in courses.items" :key="course.id" class="course">
      <RouterLink class="open" :to="`/courses/${course.id}`">{{ course.title }}</RouterLink>
      <span class="percent">{{ progress.percent(course) }}%</span>
    </li>
  </ul>
</template>

<style scoped>
.courses {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}

.course {
  display: flex;
  justify-content: space-between;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}
</style>
