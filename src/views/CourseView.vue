<script setup>
import { computed, onMounted } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { useCoursesStore } from '../stores/courses.js';
import { useProgressStore } from '../stores/progress.js';

const courses = useCoursesStore();
const progress = useProgressStore();
const route = useRoute();

const course = computed(() => courses.byId(route.params.id));

onMounted(() => {
  if (courses.status !== 'ready') {
    courses.load();
  }
});
</script>

<template>
  <RouterLink class="back" to="/courses">All courses</RouterLink>
  <p v-if="courses.status === 'loading'" class="loading">Loading courses...</p>
  <p v-else-if="courses.status === 'error'" class="error">Could not load courses</p>
  <p v-else-if="!course" class="not-found">Course not found</p>
  <template v-else>
    <h2>{{ course.title }}</h2>
    <p class="percent">Progress: {{ progress.percent(course) }}%</p>
    <ul class="lessons">
      <li v-for="lesson in course.lessons" :key="lesson.id" class="lesson">
        <label>
          <input
            type="checkbox"
            class="done"
            :checked="progress.isDone(course.id, lesson.id)"
            @change="progress.toggle(course.id, lesson.id)"
          />
          {{ lesson.title }}
        </label>
      </li>
    </ul>
  </template>
</template>

<style scoped>
.lessons {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}
</style>
