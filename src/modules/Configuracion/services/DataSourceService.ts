import {Crud} from "@/services/Crud";
import axios from "axios";

export class DataSourceService extends Crud {
    constructor() {
        super("DataSource");
    }

    async initDatasource(id: number) {
        return await axios.post(this.API_URL + "/init-datasource/" + id);
    }
}