<script setup>
import { courses } from './courses.js';
import { useCatalog } from './useCatalog.js';

const { query, page, filtered, totalPages, pageItems, setQuery, next, prev } = useCatalog(courses);
</script>

<template>
  <section class="catalog panel stack">
    <input
      class="search"
      type="search"
      placeholder="Search courses"
      :value="query"
      @input="setQuery($event.target.value)"
    />

    <ul v-if="filtered.length > 0">
      <li v-for="course in pageItems" :key="course.id" class="course">{{ course.title }}</li>
    </ul>
    <p v-else class="empty">No courses found</p>

    <nav class="row">
      <button class="prev" type="button" :disabled="page === 1" @click="prev">Back</button>
      <span class="page-label">Page {{ page }} / {{ totalPages }}</span>
      <button class="next" type="button" :disabled="page === totalPages" @click="next">Next</button>
    </nav>
  </section>
</template>
