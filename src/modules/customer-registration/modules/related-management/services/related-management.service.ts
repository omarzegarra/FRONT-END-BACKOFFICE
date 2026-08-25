import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import {
  ICatalogRelatedResponse,
  IExportMasiveRelatedBody,
  IHistoryItem,
  IPermissionBody,
  IRejectedListResponse,
  IRelated,
  IRelatedByIdBody,
  IRelatedListResponse,
  IRelatedPermisos,
  IRelatedRegisterBody,
  IRelatedUpdateBody,
  IUploadMasiveRelatedBody,
  IUploadMasiveResponse,
  IUrlParamsRejected,
  IUrlParamsRelated,
} from "../interfaces/related-management.interface";

export const getCompaniesRelatedList = (
  body: IPermissionBody,
): Promise<BaseResponse<ICatalogRelatedResponse[]>> => {
  return httpClient(`vinculados/catalogos/empresas`, {
    method: "post",
    body,
  });
};

export const getDocumentTypesRelatedList = (): Promise<
  BaseResponse<ICatalogRelatedResponse[]>
> => {
  return httpClient(`vinculados/catalogos/tipos-documento`, {
    method: "get",
  });
};

export const getPersonTypesRelatedList = (): Promise<
  BaseResponse<ICatalogRelatedResponse[]> | ICatalogRelatedResponse[]
> => {
  return httpClient(`vinculados/catalogos/tipos-persona`, {
    method: "get",
  });
};

export const getRelatedTypesList = (): Promise<
  BaseResponse<ICatalogRelatedResponse[]>
> => {
  return httpClient(`vinculados/catalogos/tipos-vinculacion`, {
    method: "get",
  });
};

export const getCountriesRelatedList = (): Promise<
  BaseResponse<ICatalogRelatedResponse[]>
> => {
  return httpClient(`vinculados/catalogos/paises`, {
    method: "get",
  });
};

export const getRelationsRelatedList = (): Promise<
  BaseResponse<ICatalogRelatedResponse[]>
> => {
  return httpClient(`vinculados/catalogos/relaciones`, {
    method: "get",
  });
};

export const getChargesRelatedList = (): Promise<
  BaseResponse<ICatalogRelatedResponse[]>
> => {
  return httpClient(`vinculados/catalogos/cargos`, {
    method: "get",
  });
};

export const getAssociationsRelatedList = (): Promise<
  BaseResponse<ICatalogRelatedResponse[]>
> => {
  return httpClient(`vinculados/catalogos/empresasVinculacion`, {
    method: "get",
  });
};

export const updateRelated = (
  id: number,
  body: IRelatedUpdateBody,
): Promise<BaseResponse<IRelated>> => {
  return httpClient(`vinculados/${id}`, {
    method: "put",
    body: body,
  });
};

export const registerRelated = (
  body: IRelatedRegisterBody,
): Promise<BaseResponse<IRelated>> => {
  return httpClient("vinculados", {
    method: "post",
    body: body,
  });
};

export const getRelatedById = (
  id: number,
): Promise<BaseResponse<IRelatedByIdBody>> => {
  return httpClient(`vinculados/${id}`, { method: "get" });
};

export const getRelatedList = (
  params: IUrlParamsRelated,
  permBody: IPermissionBody,
): Promise<BaseResponse<IRelatedListResponse>> => {
  const queryParams: Record<string, any> = {
    codUsuario: permBody.codUsuario,
    codModulo: permBody.codModulo,
    codOpcion: permBody.codOpcion,
  };

  if (params.empresaId) queryParams.empresa_id = params.empresaId;
  if (params.nombre) queryParams.nombre = params.nombre;
  if (params.nroDocumento) queryParams.nro_documento = params.nroDocumento;
  if (params.tipoVinculacionId)
    queryParams.tipo_vinculacion_id = params.tipoVinculacionId;
  if (params.relacionId !== null && params.relacionId !== undefined)
    queryParams.relacion_id = params.relacionId;
  if (params.cargoId !== null && params.cargoId !== undefined)
    queryParams.cargo_id = params.cargoId;
  if (params.estado) queryParams.estado = params.estado;
  if (params.page) queryParams.page = params.page;
  if (params.size) queryParams.page_size = params.size;

  const queryString = new URLSearchParams(queryParams).toString();

  return httpClient(`vinculados/listar?${queryString}`, { method: "get" });
};

export const exportMasiveRelated = (
  body: IExportMasiveRelatedBody,
): Promise<{ data: Blob; headers: Record<string, string> }> => {
  const { endDate, startDate, empresaId, nombre, nroDocumento, tipoVinculacionId, relacionId, cargoId, estado, page, size, codUsuario, codModulo, codOpcion } = body;
  const queryParams: Record<string, any> = {
    codUsuario,
    codModulo,
    codOpcion,
  };

  if (empresaId) queryParams.empresa_id = empresaId;
  if (nombre) queryParams.nombre = nombre;
  if (nroDocumento) queryParams.nro_documento = nroDocumento;
  if (tipoVinculacionId)
    queryParams.tipo_vinculacion_id = tipoVinculacionId;
  if (relacionId !== null && relacionId !== undefined)
    queryParams.relacion_id = relacionId;
  if (cargoId !== null && cargoId !== undefined)
    queryParams.cargo_id = cargoId;
  if (estado) queryParams.estado = estado;
  if (page) queryParams.page = page;
  if (size) queryParams.page_size = size;
  if (startDate) queryParams.fechaInicio = startDate;
  if (endDate) queryParams.fechaFin = endDate;

  const queryString = new URLSearchParams(queryParams).toString();

  return httpClient(
    `vinculados/descargarExcel?${queryString}`,
    {
      method: "post",
      config: {
        responseType: "blob",
      },
      expectedType: "Blob",
    },
  );
};

export const uploadMasiveRelated = (
  body: IUploadMasiveRelatedBody,
): Promise<BaseResponse<IUploadMasiveResponse>> => {
  const { data, codUsuario, codModulo, codOpcion } = body;

  return httpClient(
    `vinculados/carga-masiva/guardar?codUsuario=${codUsuario}&codModulo=${codModulo}&codOpcion=${codOpcion}`,
    {
      method: "post",
      body: data,
      config: {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    },
  );
};

export const getRelatedPermissions = (
  codUsuario: number,
  codModulo: number,
  codOpcion: number,
): Promise<BaseResponse<IRelatedPermisos>> => {
  return httpClient(
    `vinculados/permisos?codUsuario=${codUsuario}&codModulo=${codModulo}&codOpcion=${codOpcion}`,
    { method: "get" },
  );
};

export const getEmpresasLaboralesCatalogo = (): Promise<BaseResponse<ICatalogRelatedResponse[]>> => {
  return httpClient(`vinculados/catalogos/empresas-labores`, { method: "get" });
};

export const getEmpresasLaborales = (
  idPersona: number,
): Promise<BaseResponse<number[]>> => {
  return httpClient(`vinculados/${idPersona}/empresa-labores`, { method: "get" });
};

export const deleteRelated = (
  id: number,
  usuario: string,
  motivo?: string,
): Promise<BaseResponse<void>> => {
  const query = new URLSearchParams({ usuario });
  if (motivo) query.set("motivo", motivo);
  return httpClient(`vinculados/${id}?${query.toString()}`, {
    method: "delete",
  });
};

export const discardEliminationRelated = (
  id: number,
  usuario: string,
): Promise<BaseResponse<void>> => {
  return httpClient(`vinculados/${id}/descartar-eliminacion?usuario=${encodeURIComponent(usuario)}`, {
    method: "post",
  });
};

export const getRejectedList = (
  params: IUrlParamsRejected,
  permBody: IPermissionBody,
): Promise<BaseResponse<IRejectedListResponse>> => {
  const queryParams: Record<string, any> = {
    codUsuario: permBody.codUsuario,
    codModulo: permBody.codModulo,
    codOpcion: permBody.codOpcion,
  };

  if (params.empresaId) queryParams.empresa_id = params.empresaId;
  if (params.nombre) queryParams.nombre = params.nombre;
  if (params.nroDocumento) queryParams.nro_documento = params.nroDocumento;
  if (params.page) queryParams.page = params.page;
  if (params.size) queryParams.page_size = params.size;

  const queryString = new URLSearchParams(queryParams).toString();

  return httpClient(`vinculados/rechazados?${queryString}`, { method: "get" });
};

export const getRelatedHistory = (
  id: number,
): Promise<BaseResponse<IHistoryItem[]>> => {
  return httpClient(`vinculados/${id}/historial`, { method: "get" });
};

export const getRelatedTemplate = (
  body: IPermissionBody,
): Promise<{ data: Blob; headers: Record<string, string> }> => {
  return httpClient(`vinculados/plantilla/download`, {
    method: "post",
    body,
    config: {
      responseType: "blob",
    },
    expectedType: "Blob",
  });
};