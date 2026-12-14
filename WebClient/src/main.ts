import { createApp } from 'vue';
import App from './App.vue';
import router from './router/index';
import ui from '@nuxt/ui/vue-plugin';
import { createPinia } from 'pinia';
const lucideIcons = import('@iconify-json/lucide/icons.json');
import { addAPIProvider, addCollection } from '@iconify/vue';

addAPIProvider('', { resources: [''] });

lucideIcons
    .then((res) => {
        addCollection(res);
    })
    .catch((e) => {
        console.error('Could not load icons', e);
    });

const pinia = createPinia();
const app = createApp(App);

app.use(pinia);
app.use(router);
app.use(ui);

app.mount('#app');
