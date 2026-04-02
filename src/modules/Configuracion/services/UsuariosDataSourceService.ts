import {Crud} from "@/services/Crud";
import axios from "axios";

export class UsuariosDataSourceService extends Crud {
    constructor() {
        super("UsuariosDataSource");
    }

    async findDataSourceByUsuario(idUsuario: number) {
        return await axios.get(
            this.API_URL + "/findDataSourceByUsuario/" + idUsuario,
        );
    }

    async asignaDataSource(idUsuario: number, idDataSource: number) {
        return await axios.post(
            this.API_URL + "/asignaDataSource/" + idUsuario + "/" + idDataSource,
        );
    }

    async quitarDataSource(idUsuario: number, idDataSource: number) {
        return await axios.post(
            this.API_URL + "/quitarDataSource/" + idUsuario + "/" + idDataSource,
        );
    }

    async seleccionarDataSource(idEntidad: number) {
        return await axios.post(this.API_URL + "/seleccionarDataSource/" + idEntidad);
    }
}