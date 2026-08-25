import httpClient from '@global/providers/HttpProvider/http.service';
import { ClienteSabResponse, ClientesResponse, ConsultaRucResponse, CrearPatrimonioBody, PatrimonioApiResponse, PatrimoniosListResponse } from '../interfaces/crea-patrim.interface';

export const getClientesCrearPatrim = async (ruc?: string): Promise<ClientesResponse> => {
    try {
        const endpoint = ruc
            ? `crea-patrim-st/api/v1/clientes?ruc=${ruc}`
            : 'crea-patrim-st/api/v1/clientes';
        const response = await httpClient<ClientesResponse>(endpoint, {
            method: 'get',
        });
        return response;
    } catch (error) {
        console.error('❌ Error al obtener clientes:', error);
        return { success: false, message: 'Error al obtener clientes', data: [] };
    }
};

export const getClienteSab = async (ruc: string): Promise<ClienteSabResponse> => {
    try {
        const response = await httpClient<ClienteSabResponse>(
            `crea-patrim-st/api/v1/clientes/clientes-sab?ndoc01=${ruc}`,
            { method: 'get' }
        );
        return response;
    } catch (error) {
        console.error('❌ Error al obtener cliente SAB:', error);
        return { success: false, message: 'Error al obtener cliente SAB', data: null };
    }
};

export const consultarRucCrearPatrim = async (ruc: string): Promise<ConsultaRucResponse> => {
    return httpClient<ConsultaRucResponse>('crea-patrim-st/api/v1/consulta-ruc', {
        method: 'post',
        body: { ruc },
    });
};

export const crearPatrimonio = async (body: CrearPatrimonioBody): Promise<PatrimonioApiResponse> => {
    const response = await httpClient<PatrimonioApiResponse>('crea-patrim-st/api/v1/patrimonios', {
        method: 'post',
        body,
    });
    return response;
};

export const listarPatrimonios = async (): Promise<PatrimoniosListResponse> => {
    try {
        const response = await httpClient<PatrimoniosListResponse>('crea-patrim-st/api/v1/patrimonios/listar-patrim', {
            method: 'get',
        });
        return response;
    } catch (error) {
        console.error('❌ Error al listar patrimonios:', error);
        return { success: false, message: 'Error al listar patrimonios', data: [] };
    }
};
