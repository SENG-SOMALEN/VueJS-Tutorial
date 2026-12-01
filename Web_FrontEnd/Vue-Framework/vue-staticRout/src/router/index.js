import { createRouter, createWebHistory } from "vue-router";
import Home from "../view/Home.vue";
import About from "../view/About.vue";
import Contact from "../view/Contact.vue";

// === routes = a condition 
const routes = [
    {
        path: "/", 
        component: Home,
    },
    {
        path: "/about", 
        component: About,
    },
    {
        path: "/contact",
        component: Contact,
    }
]

// === router = display
const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router
