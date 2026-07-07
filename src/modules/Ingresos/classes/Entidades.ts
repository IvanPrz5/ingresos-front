import type {CatalogoBase} from "@/modules/Facturacion/classes/CatalogoBase.ts";

export class Entidades {
  id: number;
  razonSocial: string;
  rfc: string;
  curp: string;
  codigoPostal: string;
  alias: string;
  urlPac: string;
  usuarioPac: string;
  passwordPac: string;
  numCertificado: string;
  passwordKey: string;
  status: boolean;
  origenRecurso: boolean;
  isFisica: boolean;
  cer: any;
  key: any;
  logo: any;
  formato: any;
  idRegimenFiscal: CatalogoBase
}
