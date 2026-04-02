import {Crud} from "@/services/Crud";

export class UsuariosService extends Crud {
    constructor() {
        super("Usuarios");
    }
}