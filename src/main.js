import { createApp } from 'vue';
import App from './App';

// The screen should appear inside <div id="app">. Something on the way from index.html to App.vue is broken.
createApp(App).mount('#root');
