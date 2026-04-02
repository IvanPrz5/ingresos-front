/**
 * router/index.ts
 *
 * Automatic routes for `./src/pages/*.vue`
 */

// Composables
import {createRouter, createWebHistory} from "vue-router/auto";
import Login from "@/pages/Auth/Login.vue";
import Home from "@/pages/Home/Home.vue";
import ingresosRouter from "@/modules/Ingresos/router/module-routing.ts";
import configuracionRouter from "@/modules/Configuracion/router/module-routing.ts";

const routes = [
    {
        path: "/login",
        name: "Login",
        component: Login,
    },
    {
        path: "/",
        component: () => import("@/layouts/Dashboard/Dashboard.vue"),
        name: "Layout",
        children: [
            {
                path: "/home",
                name: "Home",
                component: Home,
            },
            ...ingresosRouter,
            ...configuracionRouter
        ],
    },
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});

export default router;