<script setup>
import { workspaceOverview } from './workspace-overview.js';
</script>

<!-- The whole screen lives in one file. Move each block into its own component in src/components/. -->
<template>
  <main class="workspace-shell">
    <section class="hero-card">
      <p class="hero-card__eyebrow">{{ workspaceOverview.productLabel }}</p>
      <h1>{{ workspaceOverview.title }}</h1>
      <p>Добро пожаловать, {{ workspaceOverview.studentName }}. Теперь экран читается как дерево компонентов, а не как один длинный файл.</p>
      <p>Текущий трек: {{ workspaceOverview.currentTrack }}</p>
    </section>

    <section class="checklist-card">
      <h2>{{ workspaceOverview.checklistTitle }}</h2>
      <ul>
        <li>{{ workspaceOverview.itemOne }}</li>
        <li>{{ workspaceOverview.itemTwo }}</li>
      </ul>
      <button type="button">{{ workspaceOverview.ctaLabel }}</button>
    </section>
  </main>
</template>

<style scoped>
.workspace-shell {
  min-height: 100vh;
  padding: 32px;
  display: grid;
  gap: 18px;
  background: linear-gradient(180deg, #eef2ff 0%, #ffffff 100%);
  font-family: Arial, sans-serif;
}

.hero-card {
  display: grid;
  gap: 10px;
  padding: 24px;
  border-radius: 24px;
  background: #ffffff;
  color: #1e1b4b;
  box-shadow: 0 20px 40px rgba(30, 27, 75, 0.08);
}

.hero-card__eyebrow {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #6366f1;
}

.checklist-card {
  display: grid;
  gap: 12px;
  padding: 24px;
  border-radius: 24px;
  background: #ffffff;
  color: #1f2937;
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);
}

h1,
h2,
p,
ul,
li {
  margin: 0;
}

ul {
  padding-left: 20px;
  display: grid;
  gap: 8px;
}

button {
  width: fit-content;
  padding: 12px 18px;
  border: 0;
  border-radius: 999px;
  background: #111827;
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
}
</style>
