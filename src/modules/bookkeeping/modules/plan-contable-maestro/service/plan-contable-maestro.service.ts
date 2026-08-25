import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { AprobarMasivoPayload, AprobarMasivoResponse, CrearCuentaMaestraCargaMasivaPayload, CreateCuentaMaestraPayload, EnviarAprobacionMasivaPayload, EnviarAprobacionMasivaResponse, GetCuentasMaestrasParams, IAlineamientoCuentaMaestra, ICargaMasivaResultItem, ICuentaMaestraItem, ICuentaMaestraResponse, IGeneralResponse, RechazarMasivoPayload, RechazarMasivoResponse, RegistrarAlineamientoPayload } from "../interface/plan-contable-maestro.interface";

export const getCuentasMaestrasList = (
  params: GetCuentasMaestrasParams
): Promise<BaseResponse<ICuentaMaestraResponse>> => {

  const query = new URLSearchParams(
    Object.entries(params)
      .filter(([_, v]) => v !== undefined && v !== "")
      .map(([k, v]) => [k, String(v)])
  ).toString();

  return httpClient(
    `/plan-contable-maestro-st/cuentas-maestras?${query}`,
    { method: "get" }
  );
};

export const createCuentaMaestra = (
  payload: CreateCuentaMaestraPayload
): Promise<BaseResponse<IGeneralResponse>> => {
  return httpClient(
    `/plan-contable-maestro-st/cuentas-maestras`,
    {
      method: "post",
      body: payload,
    }
  );
};

export const rechazarCuentaMaestra = (
  id: number,
  body: { motivo: string }
): Promise<BaseResponse<any>> => {
  return httpClient(
    `/plan-contable-maestro-st/cuentas-maestras/${id}/rechazar`,
    {
      method: "post",
      body
    }
  )
}

interface IEmpresaPrefichaResponse {
    lista: IEmpresa[];
}

interface IEmpresa {
    estado?: string,
    libreria?: string,
    ruc?: string,
    libficha?: string,
    selected?: boolean,
    codemp?: string,
    nomemp?: string,
    codlib?: string
}
// END

export const getEmpresasListTemp = (): Promise<IEmpresaPrefichaResponse> => {
  return httpClient(`/st-backoffice/precli/listar-empresas`,
    { method: "get" }
  );
};

export const aprobarCuentaMaestra = (id: number): Promise<BaseResponse<any>> => {
  return httpClient(`/plan-contable-maestro-st/cuentas-maestras/${id}/aprobar`, { method: "post" });
};

export const enviarAprobacionCuentaMaestra = (id: number): Promise<BaseResponse<any>> => {
  return httpClient(`/plan-contable-maestro-st/cuentas-maestras/${id}/enviar-aprobacion`, { method: "post" });
}

export const bloquearCuentaMaestra = (id: number): Promise<BaseResponse<any>> => {
  return httpClient(`/plan-contable-maestro-st/cuentas-maestras/${id}/bloquear`, { method: "post" });
}

export const desbloquearCuentaMaestra = (id: number): Promise<BaseResponse<any>> => {
  return httpClient(`/plan-contable-maestro-st/cuentas-maestras/${id}/desbloquear`, { method: "post" });
}

export const marcarObsoletaCuentaMaestra = (id: number): Promise<BaseResponse<any>> => {
  return httpClient(`/plan-contable-maestro-st/cuentas-maestras/${id}/marcar-obsoleta`, { method: "post" });
}

export const getCuentaMaestraById = (id: number): Promise<BaseResponse<ICuentaMaestraItem>> => {
  return httpClient(
    `/plan-contable-maestro-st/cuentas-maestras/${id}`,
    { method: "get" }
  );
};

export const updateCuentaMaestra = (
  id: number,
  body: { nombreCuenta: string; tipoCuenta: string }
): Promise<BaseResponse<any>> => {
  return httpClient(
    `/plan-contable-maestro-st/cuentas-maestras/${id}`,
    {
      method: "put",
      body
    }
  );
};

export const getAlineamientosCuentaMaestra = (
  id: number,
  page = 0,
  size = 20
): Promise<BaseResponse<IAlineamientoCuentaMaestra[]>> => {
  return httpClient(
    `/plan-contable-maestro-st/cuentas-maestras/${id}/alineamientos?page=${page}&size=${size}`,
    { method: "get" }
  );
};

export const registrarAlineamientoCuentaMaestra = (
  id: number,
  body: RegistrarAlineamientoPayload
): Promise<BaseResponse<any>> => {
  return httpClient(
    `/plan-contable-maestro-st/cuentas-maestras/${id}/alineamientos`,
    {
      method: "post",
      body
    }
  );
};

export const validarCargaMasivaCuentasMaestras = (
  body: FormData
): Promise<BaseResponse<ICargaMasivaResultItem[]>> => {
  return httpClient(`/plan-contable-maestro-st/cuentas-maestras/validar-xls`, {
    method: "post",
    body,
    config: { headers: { "Content-Type": "multipart/form-data"}},
  });
};

export const saveCargaMasivaCuentasMaestras = (
  items: CrearCuentaMaestraCargaMasivaPayload[]
): Promise<BaseResponse<any>> => {
  return httpClient(`/plan-contable-maestro-st/cuentas-maestras/carga-xls`, {
    method: "post",
    body: items
  });
};

export const downloadTemplateCuentasMaestras = (): Promise<{
  data: Blob;
  headers: Record<string, string>;
}> => {
  return httpClient(
    `/plan-contable-maestro-st/cuentas-maestras/descargar-formato`,
    {
      method: "get",
      config: { responseType: "blob" },
      expectedType: "Blob"
    }
  );
};

export const enviarAprobacionCuentaMaestraMasivo = (
  body: EnviarAprobacionMasivaPayload
): Promise<BaseResponse<EnviarAprobacionMasivaResponse>> => {
  return httpClient(`/plan-contable-maestro-st/cuentas-maestras/enviar-aprobacion/masivo`, {
    method: "post",
    body
  });
}

export const aprobarCuentaMaestraMasivo = (
  body: AprobarMasivoPayload
): Promise<BaseResponse<AprobarMasivoResponse>> => {
  return httpClient(`/plan-contable-maestro-st/cuentas-maestras/aprobar/masivo`, {
    method: "post",
    body
  });
};

export const rechazarCuentaMaestraMasivo = (
  body: RechazarMasivoPayload
): Promise<BaseResponse<RechazarMasivoResponse>> => {
  return httpClient(`/plan-contable-maestro-st/cuentas-maestras/rechazar/masivo`, {
    method: "post",
    body
  });
};

export const deleteCuentaMaestra = async (id: number): Promise<BaseResponse<any>> => {
  return httpClient(`/plan-contable-maestro-st/cuentas-maestras/${id}`, {
    method: "delete",
  });
};

export const deleteCuentaMaestraMasivo = async (ids: number[]): Promise<BaseResponse<any>> => {
  return httpClient(`/plan-contable-maestro-st/cuentas-maestras/masivo`, {
    method: "delete",
    body: { ids },
  });
};

export const downloadCuentasMaestrasExcel = (
  params?: { cuenta?: string; tipoCuenta?: string; estado?: string }
): Promise<{ data: Blob; headers: Record<string, string> }> => {
  const query = params
    ? new URLSearchParams(
        Object.entries(params)
          .filter(([_, v]) => v !== undefined && v !== "")
          .map(([k, v]) => [k, String(v)])
      ).toString()
    : "";
  return httpClient(
    `/plan-contable-maestro-st/cuentas-maestras/excel${query ? `?${query}` : ""}`,
    { method: "get", config: { responseType: "blob" }, expectedType: "Blob" }
  );
};

export const downloadCuentasMaestrasPdf = (
  params?: { cuenta?: string; tipoCuenta?: string; estado?: string }
): Promise<{ data: Blob; headers: Record<string, string> }> => {
  const query = params
    ? new URLSearchParams(
        Object.entries(params)
          .filter(([_, v]) => v !== undefined && v !== "")
          .map(([k, v]) => [k, String(v)])
      ).toString()
    : "";
  return httpClient(
    `/plan-contable-maestro-st/cuentas-maestras/pdf${query ? `?${query}` : ""}`,
    { method: "get", config: { responseType: "blob" }, expectedType: "Blob" }
  );
};