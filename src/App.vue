<script setup>
import { profileFormSeed } from './profile-form-seed.js';

// TODO: the values are scattered and the screen does not follow the buttons.
// Collect them into one reactive profileForm object with the groups fields, agreement, meta and ui.
let name = profileFormSeed.name;
let email = profileFormSeed.email;
let track = profileFormSeed.track;
let agreementAccepted = profileFormSeed.agreementAccepted;
let status = profileFormSeed.status;
let submitLabel = profileFormSeed.submitLabel;

function toggleAgreement() {
  agreementAccepted = !agreementAccepted;
}

function submit() {
  if (agreementAccepted) {
    status = 'submitted';
  }
}
</script>

<template>
  <section class="profile-form">
    <p class="eyebrow">Student Profile Draft</p>
    <h1>{{ name }}</h1>
    <p>{{ email }}</p>
    <p>Трек: {{ track }}</p>
    <p>Статус: {{ status }}</p>
    <p>Согласие: {{ agreementAccepted ? 'подтверждено' : 'не подтверждено' }}</p>
    <button type="button" class="secondary" @click="toggleAgreement">Сменить согласие</button>
    <button type="button" @click="submit">{{ submitLabel }}</button>
  </section>
</template>

<style scoped>
.profile-form {
  min-height: 100vh;
  padding: 32px;
  display: grid;
  gap: 12px;
  align-content: center;
  background: linear-gradient(180deg, #eff6ff 0%, #ffffff 100%);
  color: #1e3a8a;
  font-family: Arial, sans-serif;
  border: 1px solid #bfdbfe;
}

.eyebrow {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #2563eb;
}

h1 {
  margin: 0;
  font-size: 38px;
  line-height: 1.1;
}

p, button {
  margin: 0;
  font-size: 18px;
}

button {
  width: fit-content;
  padding: 12px 18px;
  border: 0;
  border-radius: 999px;
  background: #2563eb;
  color: #fff;
  font-weight: 700;
}

.secondary {
  background: #ffffff;
  color: #2563eb;
  border: 1px solid #2563eb;
}
</style>
