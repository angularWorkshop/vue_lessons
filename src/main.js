import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import { router } from './router.js';
import { setLatency } from './api.js';
import { installMonitoring } from './monitoring.js';

setLatency(400);

const app = createApp(App);
app.use(createPinia());
app.use(router);
installMonitoring(app, router);
app.mount('#app');
