import type {Roles} from "./Roles.ts";

export class Usuarios {
    id: number;
    nombre: string;
    apPaterno: string;
    email: string = 'email@gmail.com';
    password: string = 'adminG5';
    fechaNacimiento: Date;
    telefono: number;
    status: boolean;
    roles: Roles[];
}