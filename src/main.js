import { createApp } from 'vue';
import App from './App.vue';

// TODO: the components use a Pinia store, but the app doesn't know about Pinia yet.
createApp(App).mount('#app');
