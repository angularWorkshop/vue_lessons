import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import { router } from './router.js';
import { setLatency } from './api.js';

setLatency(400);

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount('#app');
