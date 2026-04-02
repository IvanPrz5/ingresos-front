import axios from "axios";
import {Crud} from "./Crud";
import type {Usuarios} from "@/modules/Configuracion/classes/Usuarios";

export class AuthService extends Crud {
    constructor() {
        super("Auth");
    }

    async login(credentials: Usuarios) {
        return await axios.post(this.API_URL + "/login", credentials);
    }

    async register(credentials: Usuarios) {
        return await axios.post(this.API_URL + "/register", credentials);
    }

    async isAuthorizated(id: number) {
        return await axios.get(this.API_URL + "/isAuthorizated/" + id);
    }
}