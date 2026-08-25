import httpClient from "@global/providers/HttpProvider/http.service";
import { IRescuesPaginationResult } from "../interfaces/redemptions.interface";

const getListFromResponse = <T = any>(response: any, legacyKey: string): T[] => {
  if (Array.isArray(response?.[legacyKey])) return response[legacyKey] as T[];
  if (Array.isArray(response?.data)) return response.data as T[];
  return [];
};

export const listFundsService = async () => {
  const response = await httpClient<any>("ffmm-saf/listar/listarFondos", { method: "get" });
  const funds = getListFromResponse<any>(response, "listaFondos");

  return funds.map((fund) => ({
    ...fund,
    codigo: String(fund?.codigo ?? fund?.codFondo ?? ""),
    nombre: String(fund?.nombre ?? fund?.nombrefondo ?? fund?.descripcion ?? fund?.["n ombre"] ?? fund?.["nomb re"] ?? ""),
  }));
};

export const listParticipantsService = async (codUsu: string, search = "", codigoFondo?: string) => {
  const params = new URLSearchParams();
  params.append("search", search ?? "");
  params.append("codUsu", codUsu ?? "");
  if (codigoFondo && codigoFondo !== "0") params.append("codigoFondo", codigoFondo);

  const response = await httpClient<any>(`ffmm-saf/listar/listarParticipes?${params.toString()}`, {
    method: "get",
  });
  return getListFromResponse(response, "listaParticipes");
};

export const listRescueStatesService = async () => {
  const response = await httpClient<any>("ffmm-saf/listar/listarOpciones?opciones=3018", { method: "get" });
  return getListFromResponse(response, "lista");
};

export const getAccessProfileService = async (codSubFun: string) => {
  const response = await httpClient<any>(`ffmm-saf/permisos/findSubFunc?codsubfun=${codSubFun}`, { method: "get" });
  const accesos =
    response?.objeto?.accesos ??
    response?.data?.objeto?.accesos ??
    response?.data?.accesos ??
    response?.accesos ??
    "";

  return String(accesos).toUpperCase().trim();
};

export const listRescuesService = async (params: {
  codigoFondo: string;
  codigoParticipe: string;
  fechaEjecucion: string;
  estado: string;
  fechaRegistro: string;
  nombreUsuario: string;
  codUsu: string;
  page: number;
  size: number;
}): Promise<IRescuesPaginationResult> => {
  const query = new URLSearchParams({
    codigoFondo: params.codigoFondo,
    codigoParticipe: params.codigoParticipe,
    fechaEjecucion: params.fechaEjecucion,
    estado: params.estado,
    fechaRegistro: params.fechaRegistro,
    nombreUsuario: params.nombreUsuario,
    codUsu: params.codUsu,
    page: String(params.page),
    size: String(params.size),
  });

  const response = await httpClient<any>(`ffmm-saf/listar/listarRescates?${query.toString()}`, {
    method: "get",
  });

  const pagedData =
    response?.data?.content ? response.data :
    response?.data?.data?.content ? response.data.data :
    response?.content ? response :
    null;

  const legacyList = getListFromResponse<any>(response, "lista");
  const content = pagedData?.content ?? legacyList;

  return {
    content,
    totalPages: Number(pagedData?.totalPages ?? (content.length > 0 ? 1 : 0)),
    totalElements: Number(pagedData?.totalElements ?? content.length),
    page: Number(pagedData?.number ?? Math.max(params.page - 1, 0)),
    size: Number(pagedData?.size ?? params.size),
  };
};

export const saveRescueService = (body: any) => {
  return httpClient<any>("ffmm-saf/guardarRescate", {
    method: "post",
    body,
  });
};

export const getRescueByCodeService = async (codigoRescate: number) => {
  const response = await httpClient<any>(`ffmm-saf/buscarRescate?codigoRescate=${codigoRescate}`, { method: "get" });
  return response?.rescate;
};

export const getRescueDetailService = async (codigoRescate: number) => {
  return httpClient<any>(`ffmm-saf/buscarRescateDetallado?codigoRescate=${codigoRescate}`, { method: "get" });
};

export const listPromotersService = async () => {
  const response = await httpClient<any>("ffmm-saf/listar/listarPromotores", { method: "get" });
  return getListFromResponse(response, "listaPromotores");
};

export const listRescueBanksService = async () => {
  const response = await httpClient<any>("ffmm-saf/listar/listarBancosRescate", { method: "get" });
  return getListFromResponse(response, "listaBancos");
};

export const listAccountsByParticipantAndCurrencyService = async (codigoParticipe: string, moneda: string) => {
  const response = await httpClient<any>(`ffmm-saf/listar/listarCtas?codigoParticipe=${codigoParticipe}&moneda=${moneda}`, {
    method: "get",
  });
  return getListFromResponse(response, "listaFichas");
};

export const updateRescueStatusService = (payload: {
  codigoRescate: number;
  estado: number;
  observaciones: string;
  nombreUsuario: string;
}) => {
  const query = new URLSearchParams({
    codigoRescate: String(payload.codigoRescate),
    estado: String(payload.estado),
    observaciones: payload.observaciones ?? "",
    nombreUsuario: payload.nombreUsuario,
  });

  return httpClient<any>(`ffmm-saf/actualizarEstadoRescate?${query.toString()}`, {
    method: "post",
  });
};

export const generateRescuePdfService = (codigoRescate: number) => {
  return httpClient<{ data: Blob; headers: Record<string, string> }>(`ffmm-saf/documentos/generarRescatePDF?codigoRescate=${codigoRescate}`, {
    method: "get",
    config: { responseType: "blob" },
    expectedType: "Blob",
  });
};

export const uploadSignedRescueService = (payload: {
  codigoRescate: number;
  nombreUsuario: string;
  file: File;
  extension: string;
}) => {
  const body = new FormData();
  body.append("codigoRescate", String(payload.codigoRescate));
  body.append("nombreUsuario", payload.nombreUsuario);
  body.append("archivoAdjunto", payload.file);
  body.append("nombreArchivo", payload.file.name);
  body.append("extension", payload.extension);

  return httpClient<any>("ffmm-saf/documentos/subirRescatePDF", {
    method: "post",
    body,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  });
};

export const downloadSignedRescueService = (codigoRescate: number, extension: string) => {
  return httpClient<{ data: Blob; headers: Record<string, string> }>(
    `ffmm-saf/documentos/downloadRescate/${codigoRescate}/${extension}`,
    {
      method: "get",
      config: { responseType: "blob" },
      expectedType: "Blob",
    }
  );
};

export const getRescueViewerUrl = (codigoRescate: number, extension: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "/";
  const normalizedBaseUrl = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;

  return `${normalizedBaseUrl}ffmm-saf/documentos/downloadRescate/${codigoRescate}/${extension}`;
};
