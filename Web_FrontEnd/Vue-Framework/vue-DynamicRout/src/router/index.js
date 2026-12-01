import UserList from "../pages/UserList.vue";
import UserDetail from "../pages/UserDetail.vue";
import About from "../pages/About.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
    {
        path: "/",
        component: UserList,
    },
    {
        path: "/about",
        component: About
    },
    {
        path: "/user/:id",
        component: UserDetail
        
    }
]

export const router = createRouter({
    history: createWebHistory(),
    routes
})