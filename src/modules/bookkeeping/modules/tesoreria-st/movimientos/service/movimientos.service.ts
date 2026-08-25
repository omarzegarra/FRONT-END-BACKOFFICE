import httpClient from "@global/providers/HttpProvider/http.service";
import { EmpresaResponse } from "../interfaces/empresa.interface";
import { CuentasResumenResponse } from "../interfaces/cuenta-option.interface";
import { CuentaSaldoDetalleResponse } from "../interfaces/cuenta-saldo-detalle.interface";
import { Movimiento, PageResponse } from "../interfaces/movimiento";
export const findEmpPatrim = async (): Promise<EmpresaResponse> => {
  return await httpClient<EmpresaResponse>("st-provisiones/api/permisos/findEmpPatrim", {
    method: "get"
  });
};

export const getCuentasResumen = async (
  schema: string,
  codEmp: string
): Promise<CuentasResumenResponse> => {
  return await httpClient<CuentasResumenResponse>(
    `st-provisiones/api/cuentas-bancarias/resumen?schema=${schema}&codEmp=${codEmp}`,
    {
      method: "get"
    }
  );
};

export const getCuentaSaldoDetalle = async (
  schema: string,
  codEmp: string,
  numeroCuenta: string
): Promise<CuentaSaldoDetalleResponse> => {
  return await httpClient<CuentaSaldoDetalleResponse>(
    `st-provisiones/api/cuentas-bancarias/saldo-detalle?schema=${schema}&codEmp=${codEmp}&numeroCuenta=${numeroCuenta}`,
    {
      method: "get"
    }
  )
}

export const getMovimientos = async (
  esquema: string,
  codEmp: number,
  nroCuenta: string,
  nombreDocumento?: string,
  fechaInicio?: string,
  fechaFin?: string,
  page: number = 0,
  size: number = 10
): Promise<{ data: PageResponse<Movimiento> }> => {
  const params: any = {
    esquema,
    codEmp,
    nroCuenta,
    fechaInicio,
    fechaFin,
    page,
    size
  };

  if (nombreDocumento?.trim()) {
    params.nombreDocumento = nombreDocumento.trim();
  }


  return await httpClient(
    `st-backoffice/movimientos`,
    {
      method: "get",
      params
    }
  );
};

export const crearMovimiento = async (body: any) => {
  return await httpClient(
    `st-backoffice/movimientos`,
    {
      method: "post",
      body
    }
  );
};

export const eliminarMovimiento = async (id: number) => {
  return await httpClient(
    `st-backoffice/movimientos/${id}`,
    {
      method: "delete"
    }
  );
};

export const descargarExcel = async (
  esquema: string,
  codEmp: number,
  fechaInicio: string,
  fechaFin: string
) => {

  const url = `st-backoffice/movimientos/descarga/excel?esquema=${esquema}&codEmp=${codEmp}&fechaInicio=${fechaInicio}&fechaFin=${fechaFin}`;

  const response = await httpClient(url, {
    method: "get",
    config: {
      responseType: "blob",
    }
  });

  return response as Blob;
};

export const cargaMasivaMovimientos = async (
  formData: FormData
) => {

  return await httpClient(
    `st-backoffice/movimientos/masivo`,
    {
      method: "post",
      body: formData,
      config: {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      }
    }
  );
};

export const actualizarConceptoMovimiento = async (
  id: number,
  concepto: string
) => {
  return await httpClient(
    `st-backoffice/movimientos/${id}/concepto`,
    {
      method: "put",
      body: {
        concepto
      }
    }
  );
};

export const convertirDebitoCredito = async (
  id: number
) => {

  return await httpClient(
    `st-backoffice/movimientos/${id}/convertir-debito-credito`,
    {
      method: "put"
    }
  );
};