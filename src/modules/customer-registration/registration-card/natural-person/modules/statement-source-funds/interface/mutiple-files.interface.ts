export type NAME_FILES = "OF_SUCESION" | "OF_VENTA_INMUEBLE" | "OF_DONACION";

export interface ISendMultipleFiles {
  companyCode: string;
  clientCode: string;
  documentNumber: string;
  typeDocument: string;
  nameFile: string;
  data: FormData;
}

export interface IGetMultipleFiles {
  companyCode: string;
  clientCode: string;
  nameFile: string;
}

export interface IDeleteFileBody {
  companyCode: string;
  clientCode: string;
  nameFile: string;
  keyFile: NAME_FILES;
  keyOrigin: string;
}

export interface IDeleteAllFilesBody {
  companyCode: string;
  clientCode: string;
  keyFile: NAME_FILES;
  keyOrigin: string;
}
