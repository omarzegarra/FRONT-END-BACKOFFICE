import httpClient from "@global/providers/HttpProvider/http.service";
import {
  IDeleteAllFilesBody,
  IDeleteFileBody,
  IGetMultipleFiles,
  ISendMultipleFiles,
} from "../interface/mutiple-files.interface";
import { BaseResponse } from "@global/global.interface";

export const sendMultipleFiles = (
  body: ISendMultipleFiles
): Promise<BaseResponse> => {
  return httpClient(
    `cliente/carga-documentos/cargar-archivos-masivo?codigoEmpresa=${body.companyCode}&codigoCliente=${body.clientCode}&tipoDocumento=${body.typeDocument}&numeroDocumento=${body.documentNumber}&claveRequisito=${body.nameFile}`,
    {
      method: "post",
      body: body.data,
      config: {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    }
  );
};

export const getMultipleFiles = ({
  clientCode,
  companyCode,
  nameFile,
}: IGetMultipleFiles): Promise<BaseResponse<string[]>> => {
  return httpClient(
    `cliente/carga-documentos/recuperar-archivos-masivos?codigoEmpresa=${companyCode}&codigoCliente=${clientCode}&claveRequisito=${nameFile}`,
    {
      method: "get",
    }
  );
};

export const deleteFile = (body: IDeleteFileBody): Promise<BaseResponse> => {
  return httpClient(
    `cliente/carga-documentos/eliminar-archivo-cargado?codigoEmpresa=${body.companyCode}&codigoCliente=${body.clientCode}&nombreArchivo=${body.nameFile}&claveRequisito=${body.keyFile}&idOrigenFondo=${body.keyOrigin}`,
    {
      method: "delete",
    }
  );
};

export const deleteAllFiles = (
  body: IDeleteAllFilesBody
): Promise<BaseResponse> => {
  return httpClient(
    `cliente/carga-documentos/eliminar-todos-archivos-cargados?codigoEmpresa=${body.companyCode}&codigoCliente=${body.clientCode}&claveRequisito=${body.keyFile}&idOrigenFondo=${body.keyOrigin}`,
    {
      method: "delete",
    }
  );
};
