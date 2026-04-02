import {Crud} from "@/services/Crud";
import axios from "axios";

export class UsuariosRolesService extends Crud {
    constructor() {
        super("UsuariosRoles");
    }

    async findRolesByUsuario(idUsuario: number) {
        return await axios.get(this.API_URL + "/findRolesByUsuario/" + idUsuario);
    }

    async asignaRol(idUsuario: number, idRol: number) {
        return await axios.post(
            this.API_URL + "/asignaRol/" + idUsuario + "/" + idRol
        );
    }

    async quitarRol(idUsuario: number, idRol: number) {
        return await axios.post(
            this.API_URL + "/quitarRol/" + idUsuario + "/" + idRol
        );
    }
}