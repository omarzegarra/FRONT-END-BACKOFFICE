import httpClient from "@global/providers/HttpProvider/http.service";
import { EmpresaResponse } from "../interfaces/empresa.interface";
import { CuentasResumenResponse } from "../interfaces/cuenta-option.interface";
import { CuentaSaldoDetalleResponse } from "../interfaces/cuenta-saldo-detalle.interface";
import { Movimiento } from "../interfaces/movimiento.interface";

export const findEmpPatrim = async () : Promise<EmpresaResponse> => {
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
  codEmp: string,
  codigoCuenta: number,
  fechaInicio: string,
  fechaFin: string
): Promise<Movimiento[]> => {

  return await httpClient<Movimiento[]>(
    `st-provisiones/api/cuentas-bancarias/movimientos?codEmp=${codEmp}&codigoCuenta=${codigoCuenta}&fechaInicio=${fechaInicio}&fechaFin=${fechaFin}`,
    {
      method: "get"
    }
  )

}

export const exportarMovimientosCuenta = async (
  codEmp: string,
  codigoCuenta: number,
  fechaInicio: string,
  fechaFin: string
): Promise<{
  data: Blob;
  headers: Record<string, string>;
  status: number;
}> => {
  const queryParams = new URLSearchParams({
    codEmp,
    codigoCuenta: String(codigoCuenta),
    fechaInicio,
    fechaFin
  });

  return await httpClient<{
    data: Blob;
    headers: Record<string, string>;
    status: number;
  }>(
    `st-provisiones/api/cuentas-bancarias/movimientos/exportar?${queryParams.toString()}`,
    {
      method: "get",
      expectedType: "Blob"
    }
  )
}

export const descargarConstancia = async (
  movimientoId: number
): Promise<{
  fileName: string
  file: string
  contentType: string
}> => {

  return await httpClient(
    `st-provisiones/api/cuentas-bancarias/descargar-constancia?movimientoId=${movimientoId}`,
    {
      method: "get"
    }
  )

}
