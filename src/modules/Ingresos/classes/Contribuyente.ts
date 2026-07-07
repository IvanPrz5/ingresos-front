import type {CatalogoBase} from "@/modules/Facturacion/classes/CatalogoBase.ts";

export class Contribuyente {
  id: number;
  nombre: string;
  primerApellido: string;
  segundoApellido: string;
  fechaNacimiento: string;
  razonSocial: string;
  rfc: string;
  curp: string;
  codigoPostal: string;
  personaFisica: boolean;
  representanteLegal: boolean;
  status: boolean;
  idGenero: CatalogoBase;
  idRegimenFiscal: CatalogoBase;
}
