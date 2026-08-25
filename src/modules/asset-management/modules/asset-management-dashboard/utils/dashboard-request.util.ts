import { DashboardFilterRequest } from "../interfaces/dashboard.interface";
import { FilterAssetDashboardSchema } from "../schemas/dashboard-filter.schema";

export const buildDashboardRequest = (
    data: FilterAssetDashboardSchema,
    pageSize: number,
    pageNumber: number
): DashboardFilterRequest => ({
    codempList: data.patrimonio?.length > 0 ? data.patrimonio : null,
    tipoDocumento: data.tipoDocumento || null,
    assetTypeId: data.tipoActivo ? Number(data.tipoActivo) : null,
    estado: data.estado || null,
    buscarActivo: data.assetSearch || null,
    pageSize,
    pageNumber,
});