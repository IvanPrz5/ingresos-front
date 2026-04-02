import type { Modules } from "./Modules.ts";

export class Menu {
    id: number;
    descripcion: string;
    ruta: string;
    icon: string;
    status: boolean;
    idMenuDepende: Menu;
    idModule: Modules;
}