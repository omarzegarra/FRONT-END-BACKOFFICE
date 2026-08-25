import { BaseResponse } from "@global/global.interface";
import { ICuentaMaestraResponse } from "../interface/plan-contable-maestro.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getAmarresList = (
    params: { page: number; size: number; ctactb?: string }
): Promise<BaseResponse<ICuentaMaestraResponse>> => {
    const query = new URLSearchParams(
        Object.entries(params)
            .filter(([_, v]) => v !== undefined && v !== "")
            .map(([k, v]) => [k, String(v)])
    ).toString();

    return httpClient(
        `/plan-contable-maestro-st/amarres?${query}`,
        { method: "get" }
    );
};

export const updateAmarre = (
    id: number,
    body: { ctactb: number | null; ctaama: number | null; ctarel: number | null }
): Promise<BaseResponse<any>> => {
    return httpClient(
        `/plan-contable-maestro-st/amarres/${id}`,
        { method: "put", body }
    );
};

export const descargarFormatoAmarres = (): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(`/plan-contable-maestro-st/amarres/descargar-formato`, {
        method: "get",
        config: { responseType: "blob" },
        expectedType: "Blob"
    });
};

export const cargarExcelAmarres = (file: FormData): Promise<BaseResponse<any>> => {
    return httpClient(`/plan-contable-maestro-st/amarres/cargar-excel`, {
        method: "post",
        body: file,
        config: { headers: { "Content-Type": "multipart/form-data" } }
    });
};

export const validarExcelAmarres = (file: FormData): Promise<BaseResponse<any>> => {
    return httpClient(`/plan-contable-maestro-st/amarres/validar-excel`, {
        method: "post",
        body: file,
        config: { headers: { "Content-Type": "multipart/form-data" } }
    });
};