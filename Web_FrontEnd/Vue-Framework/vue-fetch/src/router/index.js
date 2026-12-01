import { createRouter, createWebHistory } from "vue-router";
import About from "../view/About.vue";
import Home from "../view/Home.vue";
import Product from "../view/Product.vue";
import ProductDetail from "../page/ProductDetail.vue";



const routes = [
    {
        path: "/",
        component: Home
    },
    {
        path: "/about",
        component: About
    },
    {
        path: "/product",
        component: Product
    },
    {
        path: "/product/:id",
        component: ProductDetail
    }
]

export const router = createRouter({
    history: createWebHistory(),
    routes
})