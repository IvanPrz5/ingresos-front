import type {CatalogoBase} from "@/modules/Facturacion/classes/CatalogoBase.ts";

export class ConceptoFactura {
  id: number;
  cantidad: number;
  descripcion: number;
  valorUnitario: number;
  importe: number;
  descuento: number;
  isPrecargado: number;
  status: boolean;
  idObjetoImp: CatalogoBase;
  idFactura: any;
  idClaveProdServ: any;
  idClaveUnidad: any;
}
