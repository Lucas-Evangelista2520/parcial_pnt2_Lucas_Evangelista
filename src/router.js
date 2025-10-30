import { createRouter, createWebHistory } from "vue-router"


import Tabla from "./components/tabla.vue"
import Conversor from "./components/Conversor/index.vue"



const routes = [
    /* ---- definición de la ruta raíz ---- */
    //{ path: '/', component: Binding },
    { path: '/', redirect: '/conversor' },

    /* ---- definición de las rutas activas ---- */

    { path: '/tabla', component: Tabla },
    { path: '/conversor', component: Conversor },



    /* ---- definición de las rutas no existentes ---- */
    { path: '/:pathmatch(.*)*', redirect: '/conversor' },
]

const router = createRouter({
    history: createWebHistory(),
    routes: routes
})

export default router