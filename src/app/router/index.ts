import { createRouter, createWebHistory } from "vue-router";
import HomePage from '@/pages/home/HomePage.vue'
import EventsPage from "@/pages/events/EventsPage.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            name: "home",
            component: HomePage,
        },
        {
            path: "/events",
            name: "events",
            component: EventsPage
        }
    ],

    scrollBehavior() {
        return {
            top: 0
        }
    }
})

export default router;