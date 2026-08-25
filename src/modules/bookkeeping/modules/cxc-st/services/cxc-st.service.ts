import httpClient from '@global/providers/HttpProvider/http.service';

export const exportarCarteraCxc = async (fchDsd: string, fchHst: string): Promise<void> => {
    await httpClient<void>('cxc-st/api/cxc/expCarteraCxcSendMailByFch', {
        method: 'get',
        params: {
            fchDsd,
            fchHst,
            codFiltro: 0,
        },
    });
};

export const descargarCarteraExcel = (
    fchDsd: string,
    fchHst: string,
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient('cxc-st/api/cxc/descCarteraExcelByFch', {
        method: 'get',
        params: {
            fchDsd,
            fchHst,
            codFiltro: 0,
        },
        expectedType: 'Blob',
    });
};

export const descargarReporteDetraccion = (
    fchDsd: string,
    fchHst: string,
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient('cxc-st/api/cxc/descReporteDetraccion', {
        method: 'get',
        params: {
            fchDsd,
            fchHst,
        },
        expectedType: 'Blob',
    });
};
