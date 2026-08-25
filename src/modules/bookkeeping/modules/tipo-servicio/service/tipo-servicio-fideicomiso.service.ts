import { BaseResponse } from "@global/global.interface";
import { ITipoServicio } from "../interface/tipo-servicio-fideicomiso.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const listTiposServiciosFideicomiso = (id: string): Promise<BaseResponse<ITipoServicio[]>> => {
    return httpClient(
        `/st-backoffice/tipos-servicios?id=${id}&estado=99`,
        { method: "get" }
    );
};

export const crearTipoServicio = (body: {
    nombre: string; 
    subTipos: { nombre: string; ruc: string }[];
}): Promise<any> => {
    return httpClient(`/st-backoffice/tipos-servicios/crear`, 
        { method: "post", body }
    );
};

export const actualizarEstadoTipoServicio = (id: number, estado: number): Promise<any> => {
    return httpClient(`/st-backoffice/tipos-servicios/actualizar-estado/${id}?estado=${estado}`, 
        { method: "post" }
    );
};

export const actualizarTipoServicio = (id: number, body: {
    nombre: string;
}): Promise<any> => {
    return httpClient(`/st-backoffice/tipos-servicios/actualizar/${id}`, 
        { method: "put", body }
    );
};