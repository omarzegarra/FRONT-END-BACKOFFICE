
export interface IGetListParticipantsRequest {
  search: string | null;
  codUsu: string;
}

export interface IGetListParticipantsResponse {
  codigo: string;
  nombre: string;
  codigoPromotor: string;
}

export interface IGetListStatusResponse {
  codigo: string,
  nombre: string
}

export interface IGetListSuscripcionesBody {
  fondo: string,
  participe: string,
  fechaReg: string,
  estado: string,
  fechaInv: string,
  codusu: string
}


export interface IGetAvailableQuotasResponse {
  bloque: string;
  cuotasDisponibles: string;
  codigoFondo: string;
  tipoOperacion: string;
}

export interface IDownloadListSubscriptionExcel extends IGetListSuscripcionesBody {
  tipoColocacion: string;
  extraCols: boolean;
}

export interface ICertificadoData {
  fileName: string;
  filePathSP: string;
}

export interface IGetListCertificates {
  data: ICertificadoData[];
  fecha: string;
}