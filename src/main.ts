import { createApp } from 'vue'
import '@/app/styles/main.scss'
import App from './app/App.vue'
import { createPinia } from 'pinia'
import router from './app/router/index.ts'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
