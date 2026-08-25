import { BaseResponse } from "@global/global.interface";
import { ActualizarMovimientoRequest, EjecutarMotorContableRequest, EjecutarMotorContableResponse, EliminarMovimientoRequest, GetMovimientoContableDetalleParams, GetMovimientosContablesParams, IMovimientoContableDetalleResponse, IMovimientosContablesResponse, ReferenciaContableResponse, ResultadoActualizacionResponse, ResultadoSincronizacionResponse, SincronizarSconf52Request } from "../interface/movimientosContables.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getMovimientosContablesList = (
    params: GetMovimientosContablesParams
): Promise<BaseResponse<IMovimientosContablesResponse>> => {
    const query = new URLSearchParams(
        Object.entries({
            patrimonio: params.patrimonio,
            ano: params.anio,
            mes: params.mes,
            dia: params.dia,
            referencia: params.comprobante,
            page: Math.max((params.page?? 1) - 1, 0 ),
            size: params.size?? 20
        })
        .filter(([_, value]) => value !== undefined && value !== "")
        .map(([ key, value ]) => [ key, String(value) ])
    ).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/movimientos?${query}`,
        { method: "get" }
    );
};

export const getMovimientoContableDetalle = (
    params: GetMovimientoContableDetalleParams
): Promise<BaseResponse<IMovimientoContableDetalleResponse>> => {
    const query = new URLSearchParams({
        patrimonio: params.patrimonio
    }).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/asientos/${params.contador}?${query}`,
        { method: "get" }
    );
};

export const registrarMovimientoContable = (
    body: EjecutarMotorContableRequest
): Promise<BaseResponse<EjecutarMotorContableResponse>> => {
    return httpClient(
        `/plan-contable-maestro-st/contabilidad/crear`,
        {
            method: "post",
            body
        }
    );
};

export const ejecutarMotorContable = (
    body: SincronizarSconf52Request
): Promise<BaseResponse<ResultadoSincronizacionResponse>> => {
    return httpClient(
        `/plan-contable-maestro-st/contabilidad/ejecutar`,
        { method: "post", body }
    );
};

export const actualizarMovimientoContable = (
    body: ActualizarMovimientoRequest
): Promise<BaseResponse<ResultadoActualizacionResponse>> => {
    return httpClient(
        `/plan-contable-maestro-st/contabilidad/actualizar`,
        { method: "put", body }
    );
};

export const getReferenciaContable = (
    patrimonio: string
): Promise<BaseResponse<ReferenciaContableResponse>> =>
    httpClient(
        `/plan-contable-maestro-st/contabilidad/referencia?patrimonio=${patrimonio}`,
        { method: "get" }
    );

export const eliminarMovimientoContable = (
    body: EliminarMovimientoRequest
): Promise<BaseResponse> => {
    return httpClient(
        `/plan-contable-maestro-st/contabilidad/eliminar`,
        { method: "delete", body }
    );
};

export const downloadMovimientosExcel = (
    patrimonio: string
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(
        `/plan-contable-maestro-st/contabilidad/movimientos/excel?patrimonio=${patrimonio}`,
        { method: "get", config: { responseType: "blob" }, expectedType: "Blob" }
    );
};

export const downloadMovimientosPdf = (
    patrimonio: string
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(
        `/plan-contable-maestro-st/contabilidad/movimientos/pdf?patrimonio=${patrimonio}`,
        { method: "get", config: { responseType: "blob" }, expectedType: "Blob" }
    );
};