import {Crud} from "@/services/Crud";
import axios from "axios";

export class MenusService extends Crud {
    constructor() {
        super("Menus");
    }

    async findByIdModule(idModule: number) {
        return await axios.get(this.API_URL + "/findByIdModule/" + idModule);
    }

    async findMenusByRolAndModule(idUsuario: number, idModule: number) {
        return await axios.get(
            this.API_URL + "/findMenusByRolAndModule/" + idUsuario + "/" + idModule
        );
    }

    async findMenusByRole(idRol: number) {
        return await axios.get(this.API_URL + "/findMenusByRole/" + idRol);
    }

    async findAllMenus() {
        return await axios.get(this.API_URL + "/findAllMenus");
    }
}