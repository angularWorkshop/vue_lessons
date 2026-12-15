<script setup>
import { computed, ref } from 'vue';
import { courses, levels } from './courses.js';

// TODO: the filters live only in this component: a reload or a shared link loses them.
// Read the search and the level from the address (?q=…&level=…) and write every change back there.
// An empty search and the "all" level stay out of the address.
const search = ref('');
const level = ref('all');

const visible = computed(() => {
  const text = search.value.trim().toLowerCase();
  return courses.filter(course =>
    course.title.toLowerCase().includes(text)
    && (level.value === 'all' || course.level === level.value),
  );
});
</script>

<template>
<main class="screen">
  <article class="panel stack">
    <h1>Catalog Filters</h1>
    <div class="row">
      <input v-model="search" class="search" placeholder="Search" />
      <select v-model="level" class="level">
        <option v-for="item in levels" :key="item" :value="item">{{ item }}</option>
      </select>
    </div>
    <p class="count">{{ visible.length }} of {{ courses.length }} courses</p>
    <ul v-if="visible.length" class="stack courses">
      <li v-for="course in visible" :key="course.id" class="course">
        {{ course.title }} <small>({{ course.level }})</small>
      </li>
    </ul>
    <p v-else class="empty">No courses found</p>
  </article>
</main>
</template>
