import httpClient from '@global/providers/HttpProvider/http.service';
import { VinCuPatResponse } from '../interfaces/client-patrim.interface';

export const findAllVinCuPat = (): Promise<VinCuPatResponse> => {
    return httpClient('cxc-st/api/cxc/findAllVinCuPat', { method: 'get' });
};
