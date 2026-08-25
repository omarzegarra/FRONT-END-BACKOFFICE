export interface IDocumentosExcepcionRequest {
  codigoCliente: number;
  codigoEmpresa: number;
}

export interface IDocumentoExcepcion {
  tipoDocumento: string;
  descripcionCorta: string;
}

export interface IDocumentosExcepcionResponse {
  status: string;
  message: string;
  data: IDocumentoExcepcion[];
}
