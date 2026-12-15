import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import { persistUi, useUiStore } from './stores/ui-store.js';

const pinia = createPinia();
const ui = useUiStore(pinia);
ui.restore();
persistUi(ui);

createApp(App).use(pinia).mount('#app');
