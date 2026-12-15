<script setup>
</script>

<template>
<RouterView />
</template>

<style>
body {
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

input,
select {
  font: inherit;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #cbd5e1;
}

h1,
h2,
p {
  margin: 0;
}

a {
  color: #2563eb;
}
</style>
