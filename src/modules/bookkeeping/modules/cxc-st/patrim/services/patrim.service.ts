import httpClient from '@global/providers/HttpProvider/http.service';
import { PatrimResponse } from '../interfaces/patrim.interface';

export const findAllPatrim = (): Promise<PatrimResponse> => {
    return httpClient('cxc-st/api/cxc/findEstPatr', { method: 'get' });
};

export const updateEstadoPatrim = (codSubg: number, estado: number): Promise<unknown> => {
    return httpClient('cxc-st/cxc/updateEstPatrEstado', {
        method: 'post',
        params: { codSubg, estado },
    });
};
