import httpClient from '@global/providers/HttpProvider/http.service';

export const generarActa = async (file: File): Promise<any> => {
    const formData = new FormData();
    formData.append('file', file);

    return httpClient('teso-st/utilst/generarActa', {
        method: 'post',
        body: formData,
        config: {
            headers: {
                'Content-Type': undefined,
            },
            responseType: 'blob',
        },
    });
};
