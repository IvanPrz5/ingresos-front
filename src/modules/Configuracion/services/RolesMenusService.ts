import {Crud} from "@/services/Crud";
import axios from "axios";

export class RolesMenusService extends Crud {
    constructor() {
        super("RolesMenus");
    }

    async findMenusByUsuario(idUsuario: number) {
        return await axios.get(this.API_URL + "/findMenusByUsuario/" + idUsuario);
    }

    async asignaMenuInRol(idMenu: number, idRol: number) {
        return await axios.post(
            this.API_URL + "/asignaMenuInRol/" + idMenu + "/" + idRol
        );
    }

    async quitarMenuToRol(idMenu: number, idRol: number) {
        return await axios.post(
            this.API_URL + "/quitarMenuToRol/" + idMenu + "/" + idRol
        );
    }
}