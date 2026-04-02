import {defineStore} from "pinia";
import type {Modules} from "@/modules/Configuracion/classes/Modules";
import type {Usuarios} from "@/modules/Configuracion/classes/Usuarios";
import type {Entidades} from "@/modules/Ingresos/classes/Entidades.ts";

export const storeApp = defineStore("app", {
    state: () => {
        return {
            theme: "light",
            drawerState: true,
            configuratorState: false,
            usuario: null as Usuarios | null,
            autorizadoState: false,
            module: null as Modules | null,
            entidad: null as Entidades | null
        };
    },

    actions: {
        setThemeState(data: string) {
            this.theme = data;
        },
        setDrawerState(state: boolean) {
            this.drawerState = state;
        },
        setConfiguratorState(state: boolean) {
            this.configuratorState = state;
        },
        setUsuarioState(data: Usuarios) {
            this.usuario = data;
        },
        setAutorizadoState(state: boolean) {
            this.autorizadoState = state;
        },
        setModuleState(module: Modules) {
            this.module = module;
        },
        setEntidadState(entidad: Entidades) {
            this.entidad = entidad;
        }
    },
});