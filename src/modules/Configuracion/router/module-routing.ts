import type {RouteRecordRaw} from "vue-router";
import Home from "@/modules/Configuracion/pages/Home/Home.vue";
import Usuarios from "@/modules/Configuracion/pages/Usuarios/Usuarios.vue";
import Roles from "@/modules/Configuracion/pages/Roles/Roles.vue";
import Menus from "@/modules/Configuracion/pages/Menus/Menus.vue";
import DataSource from "@/modules/Configuracion/pages/DataSource/DataSource.vue";
import Entidades from "@/modules/Configuracion/pages/Entidades/Entidades.vue";

class ModuleRouting {
    constructor(private prefix: string) {
    }

    buildRoute(
        path: string,
        component: any,
        props: boolean | object = false,
    ): RouteRecordRaw {
        return {
            path: `${this.prefix}/${path}`,
            component,
            props,
        };
    }

    buildRoutes(
        routes: { path: string; component: any; props?: boolean | object }[],
    ): RouteRecordRaw[] {
        return routes.map((route) =>
            this.buildRoute(route.path, route.component, route.props),
        );
    }
}

const routeBuilder = new ModuleRouting("configuracion");

const configuracionRouter: RouteRecordRaw[] = routeBuilder.buildRoutes([
    {path: "home-configuracion", component: Home},
    {path: "usuarios", component: Usuarios},
    {path: "roles", component: Roles},
    {path: "menus", component: Menus},
    {path: "data-sources", component: DataSource},
    {path: "entidades", component: Entidades}
]);

export default configuracionRouter;