import {Crud} from "@/services/Crud.ts";
import axios from "axios";

export class ClaveUnidadService extends Crud {

  constructor() {
    super("ClaveUnidad");
  }

  async findByClave(clave: string) {
    return axios.get(this.API_URL + "/findByClave/" + clave)
  }
}
