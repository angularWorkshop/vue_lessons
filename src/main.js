import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';

const pinia = createPinia();

// TODO: bring back the saved preferences before the first render and keep saving every change.

createApp(App).use(pinia).mount('#app');
