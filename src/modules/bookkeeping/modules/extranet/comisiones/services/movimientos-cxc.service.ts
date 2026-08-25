import httpClient from '@global/providers/HttpProvider/http.service';
import { IBuscarMovimientosResponse, IPagarComisionesBody, IPagarComisionesResponse } from '../interfaces/movimientos-cxc.interface';

export interface IPatrimonioRaw {
    codSubg: number | string;
    codEmp: number;
    libreria: string;
    nomEmp: string;
}

export interface IGetPatrimoniosResponse {
    headers?: Record<string, unknown>;
    status?: boolean;
    data?: IPatrimonioRaw[];
    lst?: IPatrimonioRaw[];
    body?: {
        lst: IPatrimonioRaw[];
    };
}

export const getPatrimonios = (): Promise<IGetPatrimoniosResponse> => {
    return httpClient('cxc-st/api/cxc/getPatrimonios', {
        method: 'get'
    });
};

export interface IBuscarMovimientosBody {
    libreria: string;
    codEmp: string;
    fchDsd: string;
    fchHst: string;
    codMoneda: number;
    soloSaldoVigente?: boolean;
}

export const buscarMovimientosCxc = (body: IBuscarMovimientosBody): Promise<IBuscarMovimientosResponse> => {
    return httpClient('cxc-st/api/movCta/findMovCtaByPat', {
        method: 'post',
        body
    });
};

export const pagarComisionesCxc = (body: IPagarComisionesBody): Promise<IPagarComisionesResponse> => {
    return httpClient('cxc-st/api/movCta/pagarComisiones', {
        method: 'post',
        body
    });
};
