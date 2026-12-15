import { createApp } from 'vue';
import App from './App.vue';
import { installDemoServer } from './demo-server.js';

installDemoServer();
createApp(App).mount('#app');
