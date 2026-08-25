import { BaseResponse } from "@global/global.interface";
import { BackendPreClienteResponse, IBasicasResponse, IClientesResponse, IDetalleOperacionesFideicomisoResponse, IEmpresaResponse, IOperacionesFideicomisoResponse, IPreClienteResponse, IProveedoresResponse } from "../interface/operaciones-fideicomiso.interface";
import { publicHttpClient } from "../config/publicHttpClient";
import { EmpresaRequest } from "../interface/empresa-request.interface";
import { PreClienteRequest } from "../../preficha/interface/pre-cliente-request.interface";

export const token = "eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiIxLTEwMTAxMDEwIiwiaWF0IjoxNzcxNDI4NjYyLCJleHAiOjE3NzE1MTUwNjJ9.ewPWmU163Viq3SCfu_2RWZzwfg6w160kuPnltDl5q0sekag8ZMUMkg4bI3ruSfL9";

export const listAllEmpresas = (): Promise<BaseResponse<IEmpresaResponse[]>> => {
    return publicHttpClient(`/sn/v1/list-all-empresas`,
        { method: "get" }
    );
};

export const listOperacionesFideicomiso = (
    estadoTesoreria: number,
    fideicomisoId: number
): Promise<BaseResponse<IOperacionesFideicomisoResponse[]>> => {
    return publicHttpClient(
        `/instruccion/listar-consolidado-sifweb?estado_tesoreria=${estadoTesoreria}&fideicomisoId=${fideicomisoId}`,
        {
            method: "get",
            baseURL: "https://extranet-back.grupocorilst.com",
            token: token,
            config: {
                headers: {
                    "X-Authorization": token
                }
            }
        }
    );
};

export const detalleOperacionesFideicomiso = (
    instruccionId: number,
    fideicomisoId: number
): Promise<BaseResponse<IDetalleOperacionesFideicomisoResponse>> => {
    return publicHttpClient(
        `/instruccion/detalle?instruccionId=${instruccionId}&fideicomisoId=${fideicomisoId}`,
        {
            method: "get",
            baseURL: "https://extranet-back.grupocorilst.com",
            token: token,
            config: {
                headers: {
                    "X-Authorization": token
                }
            }
        }
    );
};

export const listAllProveedores = (body: EmpresaRequest): Promise<BaseResponse<IProveedoresResponse>> => {
    return publicHttpClient(
        `/sn/v1/list-all-proveedor`,
        {
            method: "post",
            body
        }
    )
}

export const listAllClientesPagoMasivo = (body: EmpresaRequest): Promise<BaseResponse<IClientesResponse>> => {
    return publicHttpClient(
        `/tipo-servicio/v1/list-all-clientes-pago-masivo`,
        {
            method: "post",
            body
        }
    )
}

export const getBasicas = (): Promise<BaseResponse<IBasicasResponse[]>> => {
    return publicHttpClient(`/instrucciones/basicas`,
        { method: "get" }
    );
};

export const descargarDocumento = (documentoId: number): Promise<{ data: Blob; headers: any }> => {
    return publicHttpClient(
        `/documento/descargar-documento?documentoId=${documentoId}`,
        {
            method: "get",
            baseURL: "https://extranet-back.grupocorilst.com",
            token: token,
            expectedType: "Blob",
            config: {
                headers: {
                    "X-Authorization": token
                }
            }
        }
    );
};

export const getOfficeOnlineUrl = (documentoId: number): string => {
    const fileUrl = `https://extranet-back.grupocorilst.com/documento/ver-documento?documentoId=${documentoId}`;
    return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(fileUrl)}`;
};

export const listAllPreClientes = (
    body: PreClienteRequest,
    page: number,
    size: number
): Promise<BackendPreClienteResponse> => {
    return publicHttpClient(
        `/precli/findAll/${page}/${size}`,
        {
            method: "post",
            baseURL: "https://backoffice-back-stextranet-qa.grupocoril.pe",
            body
        }
    );
};