import { BaseResponse } from "@global/global.interface";
import { GetPlanCuentaDetalleParams, GetPlanCuentasParams, IPlanCuentasItem, IPlanCuentasResponse, IZonasItem, PlanCuentasReportFormat } from "../interface/planCuentas.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getPlanCuentasList = (
    params: GetPlanCuentasParams
): Promise<BaseResponse<IPlanCuentasResponse>> => {
    const query = new URLSearchParams(
        Object.entries({
            patrimonio: params.patrimonio,
            zona: params.zona,
            filtro: params.cuenta,
            soloActivas: false,
            page: Math.max((params.page ?? 1) - 1, 0),
            size: params.size ?? 20,
        })
            .filter(([_, value]) => value !== undefined && value !== "")
            .map(([key, value]) => [key, String(value)])
    ).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas?${query}`,
        { method: "get" }
    );
};

export const getZonasList = (
    patrimonio: string
): Promise<BaseResponse<IZonasItem[]>> => {
    const query = new URLSearchParams({ patrimonio }).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas/zona?${query}`,
        { method: "get" }
    );
};

export const getPlanCuentaDetalle = (
    params: GetPlanCuentaDetalleParams
): Promise<BaseResponse<IPlanCuentasItem>> => {
    const query = new URLSearchParams({
        patrimonio: params.patrimonio
    }).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas/${params.rubro}/${params.cuenta}/${params.scta}/${params.auxl}/${params.subau1}/${params.subaux}?${query}`,
        { method: "get" }
    );
};

export const downloadPlanCuentasTipoReport = (
    params: Pick<GetPlanCuentasParams, "patrimonio" | "zona" | "tipo"> & {
        format: PlanCuentasReportFormat;
    }
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    const query = new URLSearchParams({
        patrimonio: params.patrimonio ?? "",
        zona: params.zona ?? "",
        tipo: params.tipo || "TODAS"
    }).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas/tipo/${params.format}?${query}`,
        {
            method: "get",
            config: { responseType: "blob" },
            expectedType: "Blob"
        }
    );
};

export const downloadPlanCuentasSaldosMensualesReport = (
    params: Pick<GetPlanCuentasParams, "patrimonio" | "zona"> & {
        format: PlanCuentasReportFormat;
    }
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    const query = new URLSearchParams({
        patrimonio: params.patrimonio ?? "",
        zona: params.zona ?? "",
        soloActivas: "true"
    }).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas/saldos-mensuales/${params.format}?${query}`,
        {
            method: "get",
            config: { responseType: "blob" },
            expectedType: "Blob"
        }
    );
};

export const downloadPlanCuentasSaldoCeroReport = (
    params: Pick<GetPlanCuentasParams, "patrimonio" | "zona"> & {
        format: PlanCuentasReportFormat;
        soloMovimiento: boolean;
    }
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    const query = new URLSearchParams({
        patrimonio: params.patrimonio ?? "",
        zona: params.zona ?? "",
        soloMovimiento: String(params.soloMovimiento)
    }).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas/saldo-cero/${params.format}?${query}`,
        {
            method: "get",
            config: { responseType: "blob" },
            expectedType: "Blob"
        }
    );
};

export const downloadPlanCuentasResumenCuentaMayorReport = (
    params: Pick<GetPlanCuentasParams, "patrimonio" | "zona"> & {
        format: PlanCuentasReportFormat;
        nivel?: number;
    }
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    const query = new URLSearchParams({
        patrimonio: params.patrimonio ?? "",
        zona: params.zona ?? "",
        nivel: String(params.nivel ?? 2)
    }).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas/resumen-cuenta-mayor/${params.format}?${query}`,
        {
            method: "get",
            config: { responseType: "blob" },
            expectedType: "Blob"
        }
    );
};

export const downloadPlanCuentasReporte = (
    params: Pick<GetPlanCuentasParams, "patrimonio" | "zona"> & {
        format: PlanCuentasReportFormat;
    }
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    const query = new URLSearchParams({
        patrimonio: params.patrimonio ?? "",
        zona: params.zona ?? "",
        soloActivas: "true"
    }).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas/reporte/${params.format}?${query}`,
        {
            method: "get",
            config: { responseType: "blob" },
            expectedType: "Blob"
        }
    );
};

export const downloadPlanCuentasEstructuraJerarquicaReport = (
    params: Pick<GetPlanCuentasParams, "patrimonio" | "zona"> & {
        format: PlanCuentasReportFormat;
    }
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    const query = new URLSearchParams({
        patrimonio: params.patrimonio ?? "",
        zona: params.zona ?? "",
        soloActivas: "true"
    }).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas/estructura-jerarquica/${params.format}?${query}`,
        {
            method: "get",
            config: { responseType: "blob" },
            expectedType: "Blob"
        }
    );
};

export const downloadPlanCuentasEstadoReport = (
    params: Pick<GetPlanCuentasParams, "patrimonio" | "zona"> & {
        format: PlanCuentasReportFormat;
        estado?: string;
    }
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    const query = new URLSearchParams({
        patrimonio: params.patrimonio ?? "",
        zona: params.zona ?? "",
        estado: params.estado || "TODAS"
    }).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas/estado/${params.format}?${query}`,
        {
            method: "get",
            config: { responseType: "blob" },
            expectedType: "Blob"
        }
    );
};

export const downloadPlanCuentasComparativoCierreReport = (
    params: Pick<GetPlanCuentasParams, "patrimonio" | "zona"> & {
        format: PlanCuentasReportFormat;
        soloMovimiento: boolean;
    }
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    const query = new URLSearchParams({
        patrimonio: params.patrimonio ?? "",
        zona: params.zona ?? "",
        soloMovimiento: String(params.soloMovimiento)
    }).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas/comparativo-cierre/${params.format}?${query}`,
        {
            method: "get",
            config: { responseType: "blob" },
            expectedType: "Blob"
        }
    );
};

export const downloadPlanCuentasLibroDiarioReport = (
    params: Pick<GetPlanCuentasParams, "patrimonio" | "zona"> & {
        format: PlanCuentasReportFormat;
    }
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    const query = new URLSearchParams({
        patrimonio: params.patrimonio ?? "",
        zona: params.zona ?? "",
    }).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas/libro-diario/${params.format}?${query}`,
        {
            method: "get",
            config: { responseType: "blob" },
            expectedType: "Blob"
        }
    );
};

export const deletePlanCuenta = (
    codigoCuenta: string,
    patrimonio: string
): Promise<BaseResponse<null>> => {
    const code = codigoCuenta.replace(/\./g, '');
    const query = new URLSearchParams({ patrimonio }).toString();
    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas/${code}?${query}`,
        { method: "delete" }
    );
};

export const updatePlanCuentaDescripcion = (
    codigoCuenta: string,
    patrimonio: string,
    descripcion: string
): Promise<BaseResponse<IPlanCuentasItem>> => {
    const code = codigoCuenta.replace(/\./g, '');
    const query = new URLSearchParams({ patrimonio }).toString();
    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas/${code}?${query}`,
        { method: "patch", body: { descripcion } }
    );
};