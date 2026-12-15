<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { courses, levels } from './courses.js';

const route = useRoute();
const router = useRouter();

const search = computed(() => (typeof route.query.q === 'string' ? route.query.q : ''));
const level = computed(() => (levels.includes(route.query.level) ? route.query.level : 'all'));

function updateFilters(nextSearch, nextLevel) {
  const query = {};
  if (nextSearch !== '') query.q = nextSearch;
  if (nextLevel !== 'all') query.level = nextLevel;
  router.replace({ query });
}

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
      <input
        :value="search"
        class="search"
        placeholder="Search"
        @input="updateFilters($event.target.value, level)"
      />
      <select :value="level" class="level" @change="updateFilters(search, $event.target.value)">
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
