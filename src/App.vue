<script setup>
import { reactive } from 'vue';
import { settingsSeed } from './settings-seed.js';

const settingsForm = reactive({
  ...settingsSeed,
  channels: [...settingsSeed.channels],
});
</script>

<template>
  <form class="settings-form">
    <h1>Workspace Settings</h1>
    <label>
      <input v-model="settingsForm.notificationsEnabled" type="checkbox" />
      Notifications enabled
    </label>
    <fieldset>
      <legend>Channels</legend>
      <label><input v-model="settingsForm.channels" type="checkbox" value="email" /> Email</label>
      <label><input v-model="settingsForm.channels" type="checkbox" value="push" /> Push</label>
    </fieldset>
    <fieldset>
      <legend>Layout</legend>
      <label><input v-model="settingsForm.layoutMode" type="radio" value="compact" /> Compact</label>
      <label><input v-model="settingsForm.layoutMode" type="radio" value="comfortable" /> Comfortable</label>
    </fieldset>
    <label>
      Language
      <select v-model="settingsForm.language">
        <option value="ru">Русский</option>
        <option value="en">English</option>
      </select>
    </label>
    <p>Уведомления: {{ settingsForm.notificationsEnabled ? 'Вкл' : 'Выкл' }}</p>
    <p>Каналы: {{ settingsForm.channels.join(', ') || 'нет' }}</p>
    <p>Режим: {{ settingsForm.layoutMode }}</p>
    <p>Язык: {{ settingsForm.language }}</p>
  </form>
</template>

<style scoped>
.settings-form {
  min-height: 100vh;
  padding: 32px;
  display: grid;
  gap: 12px;
  align-content: center;
  background: linear-gradient(180deg, #fff7ed 0%, #ffffff 100%);
  color: #9a3412;
  font-family: Arial, sans-serif;
}

fieldset {
  border: 1px solid #fdba74;
  border-radius: 16px;
  padding: 16px;
}
</style>
