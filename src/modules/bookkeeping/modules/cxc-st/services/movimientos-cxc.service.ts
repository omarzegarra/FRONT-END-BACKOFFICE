import httpClient from '@global/providers/HttpProvider/http.service';
import { IBuscarMovimientosResponse } from '../interfaces/movimientos-cxc.interface';

export interface IPatrimonioOption {
    value: string;
    label: string;
}

export interface IMonedaOption {
    value: string;
    label: string;
}

export interface IPatrimonioRaw {
    codSubg: number;
    codEmp: number;
    libreria: string;
    nomEmp: string;
}

export interface IGetPatrimoniosResponse {
    headers: Record<string, unknown>;
    body: {
        lst: IPatrimonioRaw[];
    };
}

export const getPatrimonios = (): Promise<IGetPatrimoniosResponse> => {
    return httpClient('cxc-st/api/cxc/getPatrimonios', {
        method: 'get',
    });
};

export interface IBuscarMovimientosBody {
    libreria: string;
    codEmp: string;
    fchDsd: string;
    fchHst: string;
    codMoneda: number;
}

export const buscarMovimientosCxc = (body: IBuscarMovimientosBody): Promise<IBuscarMovimientosResponse> => {
    return httpClient('cxc-st/api/movCta/findMovCtaByPat', {
        method: 'post',
        body,
    });
};
