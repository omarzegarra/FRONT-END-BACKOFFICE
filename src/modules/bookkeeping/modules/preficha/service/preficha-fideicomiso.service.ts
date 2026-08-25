import httpClient from "@global/providers/HttpProvider/http.service";
import { ApiCustomResponse, IDepartamentoResponse, IDistritosResponse, IEmpresaPrefichaResponse, IPaisesPrefichaResponse, IPreClienteRequest, IPreClienteTestRequest, IProvinciasResponse, IRolesResponse, IRolPreClienteResponse, mapPreClienteResponse, PersonaReniecResponse } from "../interface/pre-cliente-request.interface";
import { BaseResponse } from "@global/global.interface";

export const getEmpresasList = (): Promise<IEmpresaPrefichaResponse> => {
  return httpClient(`/st-backoffice/precli/listar-empresas`,
    { method: "get" }
  );
};

export const getPaisesList = (): Promise<IPaisesPrefichaResponse> => {
    return httpClient(`/st-backoffice/util/findAllPaises`,
        { method: "get" }
    );
};

export const getDepartamentosList = (digide: string): Promise<IDepartamentoResponse> => {
    return httpClient(`/st-backoffice/util/findAllByDigide?digide=${digide}`, 
        { method: "get" }
    );
};

export const getProvinciasList = (codUbi: string): Promise<IProvinciasResponse> => {
    return httpClient(`/st-backoffice/util/findAllProvincias?codUbi=${codUbi}`, 
        { method: "get" }
    );
};

export const getDistritosList = (codUbi: string): Promise<IDistritosResponse> => {
    return httpClient(`/st-backoffice/util/findAllDistritos?codUbi=${codUbi}`, 
        { method: "get" }
    );
};

export const getRoles = (): Promise<IRolesResponse> => {
    return httpClient(`/st-backoffice/rofi/getRoles`,
        { method: "get" }
    )
}

export const createPreCliente = (data: IPreClienteRequest): Promise<any> => {
    return httpClient(`/st-backoffice/precli/new`, {
        method: "post",
        body: data,
    });
};

export const getPreCliente = async (
    page: number,
    size: number,
    data: IPreClienteTestRequest
) => {
    const response = await httpClient<ApiCustomResponse>(
        `/st-backoffice/precli/findAll/${page}/${size}`,
        {
            method: "post",
            body: data
        }
    );
    return mapPreClienteResponse(response);
};

export const getRolesPreCliente = (codPer: number): Promise<IRolPreClienteResponse> => {
    return httpClient(`/st-backoffice/precli/findAllRoles/${codPer}`, {
        method: "get"
    });
};

export const cambiarEstatusPreCliente = (codPer: number, estado: number): Promise<any> => {
    return httpClient(`/st-backoffice/precli/cambiarEstatus`, {
        method: "post",
        body: { codPer, estado }
    });
};

export const obtenerPersonaReniec = async (                                                                                                                                                                                                                                
    numeroDocumento: string                                                                                                                                                                                                                                                  
): Promise<BaseResponse<PersonaReniecResponse>> => {                                                                                                                                                                                                                       
    return httpClient("st-backoffice/persona-reniec/obtener", { 
        method: "post",
        body: {
            tipoDocumento: "1",
            numeroDocumento: numeroDocumento
        }
    });
};  

export const updatePreCliente = (data: any): Promise<any> => {
    return httpClient(`/st-backoffice/precli/update`, {
        method: "post",
        body: data,
    });
};

export const deletePreCliente = (codPer: number): Promise<any> => {
    return httpClient(`/st-backoffice/precli/delete`, {
        method: "post",
        body: { codPer },
    });
};