export interface IShowDocument {
  numeroDocumento: string;
  tipoDocumento: string; // DOCUMENTO_IDENTIDAD-> para las fotos, FICHA_CLIENTE->para la ficha
  caraDocumento: string; // FRONTAL-> para la foto frontal, ADVERSO->para la foto reverso
}

export interface IDownloadDocument {
  codigoEmpresa: string;
  codigoCliente: string;
  codigoRequisito: string; // DOCUMENTO_IDENTIDAD-> para las fotos, FICHA_CLIENTE->para la ficha
  archivo: string;
  tipoDocumento?: string; // DOCUMENTO_IDENTIDAD-> para las fotos, FICHA_CLIENTE->para la ficha
}
