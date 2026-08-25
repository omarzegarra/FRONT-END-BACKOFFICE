import * as yup from "yup";

export const filterAssetDashboardSchema = yup.object({
    patrimonio: yup.array().of(yup.number()).nullable().default([]),
    tipoDocumento: yup.string().nullable().default(""),
    tipoActivo: yup.string().nullable().default(""),
    estado: yup.string().nullable().default(""),
    assetSearch: yup.string().nullable().default(""),
});

export type FilterAssetDashboardSchema = yup.InferType<typeof filterAssetDashboardSchema>;

export const FILTERS_DASHBOARD_DEFAULT: FilterAssetDashboardSchema = {
    patrimonio: [],
    tipoDocumento: "",
    tipoActivo: "",
    estado: "",
    assetSearch: "",
};