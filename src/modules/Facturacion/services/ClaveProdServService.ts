import {Crud} from "@/services/Crud.ts";
import axios from "axios";

export class ClaveProdServService extends Crud {

  constructor() {
    super("ClaveProdServ");
  }

  async findByClave(clave: string) {
    return axios.get(this.API_URL + "/findByClave/" + clave)
  }
}
