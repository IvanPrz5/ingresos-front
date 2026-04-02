import axios from "axios";
import {Crud} from "@/services/Crud.ts";

export class ModulesService extends Crud {
    constructor() {
        super("Modules");
    }

    async findFirstByOrderByIdAsc() {
        return await axios.get(this.API_URL + "/findFirstByOrderByIdAsc");
    }
}