import axios from "axios";

export class Crud {
    API_URL: string;

    constructor(nameComponent: string) {
        this.API_URL = "http://172.16.50.40:8585/api/v1/" + nameComponent;
    }

    async findAll() {
        return await axios.get(this.API_URL + "/findAll");
    }

    async findById(id: number) {
        return await axios.get(this.API_URL + "/findById/" + id);
    }

    async saveOrUpdate(obj: any) {
        return await axios.post(this.API_URL + "/saveOrUpdate", obj);
    }
}