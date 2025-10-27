import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'  // ← Esto debe estar

createApp(App).use(router).mount('#app')