<script setup>
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <div class="shell">
    <header class="app-header">
      <h1>Shop admin</h1>
      <nav class="nav">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/reports">Reports</RouterLink>
        <RouterLink to="/settings">Settings</RouterLink>
      </nav>
    </header>
    <main class="page">
      <RouterView />
    </main>
  </div>
</template>

<style>
body {
  margin: 0;
  background: #f8fafc;
  color: #0f172a;
  font-family: Arial, sans-serif;
}

.shell {
  max-width: 720px;
  margin: 0 auto;
  padding: 24px;
  display: grid;
  gap: 16px;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.app-header h1 {
  margin: 0;
  font-size: 22px;
}

.nav {
  display: flex;
  gap: 12px;
}

.nav a {
  color: #2563eb;
  text-decoration: none;
}

.nav a.router-link-exact-active {
  font-weight: bold;
  text-decoration: underline;
}

.page {
  padding: 18px;
  border-radius: 18px;
  background: white;
  border: 1px solid #dbeafe;
  display: grid;
  gap: 12px;
}

.page h2 {
  margin: 0;
}

button {
  justify-self: start;
  border: 0;
  border-radius: 12px;
  padding: 10px 14px;
  background: #2563eb;
  color: white;
  font: inherit;
  cursor: pointer;
}
</style>
