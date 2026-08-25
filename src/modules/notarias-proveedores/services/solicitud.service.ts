import httpClient from "@global/providers/HttpProvider/http.service";
import {
  ISolicitudListRequest,
  ISolicitudGetRequest,
  ISolicitudDeleteRequest,
  ISolicitudConfirmarRequest,
  IEmpresasByUsuRequest,
  IClientesRequest,
  IProveedoresRequest,
  IAprobarComprobanteRequest,
  IAprobarEntornoComprobanteRequest,
  IRechazarComprobanteRequest,
  IPagosMasivosRequest,
  IProcesarPagosMasivosRequest,
  IPagosMasivosReporteRequest,
} from "../interfaces/request/solicitud.interface";
import {
  ISolicitudListResponse,
  ISolicitudDashboardResponse,
  ISolicitudDetailResponse,
  IEstadosResponse,
  IEmpresasResponse,
  IClientesResponse,
  IProveedoresResponse,
  IBancosResponse,
  IClientesFideicomisoResponse,
  ITiposRegistroResponse,
  IComprobantePagoResponse,
  IPagosMasivosResponse,
  ICuentasPagadorResponse,
  IClientesPagoMasivoResponse,
  IPagosMasivosReporteResponse,
} from "../interfaces/response/solicitud.interface";

const p = <T>(endpoint: string, options: Parameters<typeof httpClient>[1]): Promise<T> =>
  httpClient<T>(`spring-notaria-service/${endpoint}`, options);

export const getListSolicitudes = (body: ISolicitudListRequest): Promise<ISolicitudListResponse> =>
  p<ISolicitudListResponse>("sn/v1/list-all-solicitudes", { method: "post", body });

export const getListSolicitudesDashboard = (body: ISolicitudListRequest): Promise<ISolicitudDashboardResponse> =>
  p<ISolicitudDashboardResponse>("sn/v1/list-all-solicitudes-resumen", { method: "post", body });

export const getSolicitud = (body: ISolicitudGetRequest): Promise<ISolicitudDetailResponse> =>
  p<ISolicitudDetailResponse>("sn/v1/get-solicitud", { method: "post", body });

export const insertSolicitud = (body: object): Promise<any> =>
  p<any>("sn/v1/ins-solicitud", { method: "post", body });

export const updateSolicitud = (body: object): Promise<any> =>
  p<any>("sn/v1/upd-solicitud", { method: "post", body });

export const deleteSolicitud = (body: ISolicitudDeleteRequest): Promise<any> =>
  p<any>("sn/v1/del-solicitud", { method: "post", body });

export const confirmarSolicitudPago = (body: ISolicitudConfirmarRequest): Promise<any> =>
  p<any>("sn/v1/confirmar-solicitud", { method: "post", body });

export const getEstadosSolicitud = (): Promise<IEstadosResponse> =>
  p<IEstadosResponse>("sn/v1/list-all-estados", { method: "get" });

export const getEmpresasByUsuario = (params: IEmpresasByUsuRequest): Promise<IEmpresasResponse> =>
  p<IEmpresasResponse>("sn/v1/list-all-empresas-asig", {
    method: "get",
    params: {
      codUsuario: params.codusu,
      codSubFuncion: params.codsubfun,
      codAplicacion: params.codapp,
    },
  });

export const getClientesAll = (body: IClientesRequest): Promise<IClientesResponse> =>
  p<IClientesResponse>("tipo-servicio/v1/list-all-clientes", { method: "post", body });

export const getClientesNuevaSolicitud = (body: IClientesRequest): Promise<IClientesResponse> =>
  p<IClientesResponse>("tipo-servicio/v1/list-all-clientes-nueva-sol", { method: "post", body });

export const getProveedores = (body: IProveedoresRequest): Promise<IProveedoresResponse> =>
  p<IProveedoresResponse>("sn/v1/list-all-proveedor", { method: "post", body });

export const getBancos = (body: { empresaId: number | null }): Promise<IBancosResponse> =>
  p<IBancosResponse>("sn/v1/list-all-bancos", { method: "post", body });

export const descargarExcel = async (body: ISolicitudListRequest): Promise<void> => {
  const res = await p<{ data: Blob; headers: any }>("sn/v1/descargarExcel", { method: "post", body, expectedType: "Blob" });
  const url = window.URL.createObjectURL(res.data);
  const link = document.createElement("a");
  link.href = url;
  link.download = "solicitudes.xlsx";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

export const uploadAdjuntoSolicitud = async (file: File): Promise<any> => {
  const formData = new FormData();
  formData.append("file", file);
  return p<any>("sn/v1/upload", {
    method: "post",
    body: formData,
    config: { headers: { "Content-Type": undefined } },
  });
};

export const downloadAdjuntoSolicitud = (fileName: string): Promise<any> =>
  p<any>(`sn/v1/download/${encodeURIComponent(fileName)}`, { method: "get", expectedType: "Blob" });

export const downloadAdjuntoProveedor = (idEntregable: number, idAttachment: number, name: string): Promise<any> =>
  p<any>(`cp/v1/download-adjuntos-proveedor/${idEntregable}/${idAttachment}/${encodeURIComponent(name)}`, { method: "get", expectedType: "Blob" });

export const deleteAdjuntoSolicitud = (body: { id: number; idSol: number }): Promise<any> =>
  p<any>("sn/v1/delete-adjunto", { method: "post", body });

export const uploadAdjuntoPago = async (file: File): Promise<any> => {
  const formData = new FormData();
  formData.append("file", file);
  return p<any>("sn/v1/uploadpago", {
    method: "post",
    body: formData,
    config: { headers: { "Content-Type": undefined } },
  });
};

export const downloadAdjuntoPago = (fileName: string): Promise<any> =>
  p<any>(`sn/v1/file/${encodeURIComponent(fileName)}`, { method: "get", expectedType: "Blob" });

export const getClientesByFideicomiso = (idFideicomiso: string | number): Promise<IClientesFideicomisoResponse> =>
  p<IClientesFideicomisoResponse>(`cp/v1/getClientes/${encodeURIComponent(String(idFideicomiso))}`, { method: "get" });

export const getTiposRegistro = (): Promise<ITiposRegistroResponse> =>
  p<ITiposRegistroResponse>("cp/v1/getTiposServicio", { method: "get" });

export const getComprobantePago = (id: number | string): Promise<IComprobantePagoResponse> =>
  p<IComprobantePagoResponse>(`cp/v1/get-comprobante-pago/${encodeURIComponent(String(id))}`, { method: "get" });

export const actualizarEstadoComprobantePago = (body: IAprobarComprobanteRequest): Promise<any> =>
  p<any>("cp/v1/upd-estado-comprobante-pago", { method: "post", body });

export const actualizarEstadoLegalComprobantePago = (body: IAprobarComprobanteRequest): Promise<any> =>
  p<any>("cp/v1/upd-estado-legal-comprobante-pago", { method: "post", body });

export const actualizarIdEntornoComprobantePago = (
  id: number | string,
  body: IAprobarEntornoComprobanteRequest
): Promise<any> =>
  p<any>(`cp/v1/upd-identorno-comprobante-pago/${encodeURIComponent(String(id))}`, { method: "put", body });

export const rechazarComprobantePago = (
  id: number | string,
  body: IRechazarComprobanteRequest
): Promise<any> =>
  p<any>(`cp/v1/rechazar-comprobante-pago/${encodeURIComponent(String(id))}`, { method: "put", body });

export const getPagosMasivos = (body: IPagosMasivosRequest): Promise<IPagosMasivosResponse> =>
  p<IPagosMasivosResponse>("sn/v1/get-pagos-masivos", { method: "post", body });

export const procesarPagosMasivos = (body: IProcesarPagosMasivosRequest): Promise<any> =>
  p<any>("sn/v1/proc-pagos-masivos", { method: "post", body });

export const getClientesPagoMasivo = (body: IClientesRequest): Promise<IClientesPagoMasivoResponse> =>
  p<IClientesPagoMasivoResponse>("tipo-servicio/v1/list-all-clientes-pago-masivo", { method: "post", body });

export const getCuentasPagador = (libreria: string, idbanco: number | string): Promise<ICuentasPagadorResponse> =>
  p<ICuentasPagadorResponse>("sn/v1/list-cuentas-pagador", {
    method: "get",
    params: { libreria, idbanco },
  });

export const downloadAdjuntoRechazo = (fileName: string): Promise<any> =>
  p<any>(`sn/v1/file-rechazo/${encodeURIComponent(fileName)}`, { method: "get", expectedType: "Blob" });

export const previewAdjuntoSolicitud = (fileName: string): Promise<any> =>
  p<any>(`sn/v1/download-preview/${encodeURIComponent(fileName)}`, { method: "get", expectedType: "Blob" });

export const previewAdjuntoProveedor = (idEntregable: number, idAttachment: number, name: string): Promise<any> =>
  p<any>(`cp/v1/download-adjuntos-proveedor-preview/${idEntregable}/${idAttachment}/${encodeURIComponent(name)}`, { method: "get", expectedType: "Blob" });

export const previewAdjuntoRechazo = (fileName: string): Promise<any> =>
  p<any>(`sn/v1/file-rechazo-preview/${encodeURIComponent(fileName)}`, { method: "get", expectedType: "Blob" });

export const getPagosMasivosReporte = (body: IPagosMasivosReporteRequest): Promise<IPagosMasivosReporteResponse> =>
  p<IPagosMasivosReporteResponse>("sn/v1/get-pagos-masivos-reporte", { method: "post", body });

export const getClientesAllReporte = (body: IClientesRequest): Promise<IClientesResponse> =>
  p<IClientesResponse>("tipo-servicio/v1/list-all-clientes-repo-pago-masivo", { method: "post", body });

export const previewAdjuntoProveedorByName = (fileName: string): Promise<any> =>
  p<any>(`cp/v1/filepdf/${encodeURIComponent(fileName)}`, { method: "get", expectedType: "Blob" });

export const uploadAdjuntoSolicitudRechazo = async (file: File): Promise<any> => {
  const formData = new FormData();
  formData.append("file", file);
  return p<any>("sn/v1/upload-rechazo", {
    method: "post",
    body: formData,
    config: { headers: { "Content-Type": undefined } },
  });
};
