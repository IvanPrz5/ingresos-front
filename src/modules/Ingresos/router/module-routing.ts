import type {RouteRecordRaw} from "vue-router";
import Home from "@/modules/Ingresos/pages/Home/Home.vue";
import DataSource from "@/modules/Configuracion/pages/DataSource/DataSource.vue";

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
        }
    };

    buildRoutes(
        routes: { path: string; component: any; props?: boolean | object }[],
    ): RouteRecordRaw[] {
        return routes.map((route) =>
            this.buildRoute(route.path, route.component, route.props)
        );
    }
}

const routeBuilder = new ModuleRouting("ingresos");

const ingresosRouter: RouteRecordRaw[] = routeBuilder.buildRoutes([
    {path: "home-ingresos", component: Home},
    {path: "data-sources", component: DataSource}
]);

export default ingresosRouter;