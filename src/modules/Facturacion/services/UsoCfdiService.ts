import {Crud} from "@/services/Crud.ts";
import axios from "axios";

export class UsoCfdiService extends Crud {
  constructor() {
    super("UsoCfdi");
  }

  async findAllUsoCfdiByReFiscalContrib() {
    return axios.get(this.API_URL + "/findAllUsoCfdiByReFiscalContrib");
  }
}
