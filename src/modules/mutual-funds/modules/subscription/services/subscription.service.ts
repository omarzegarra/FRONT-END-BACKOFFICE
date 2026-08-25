import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IGetListCertificates, IGetListStatusResponse, IGetListSuscripcionesBody, IMutualFundSubscription } from "../interfaces/subscription.interface";
import { IActionSubscriptionBody, IDowndloadDeposit, IDownloadDocFirmado, IDownloadSubscriptionContract, IGetAvailableQuotasResponse, IInsertDepositBody, IInsertDepositResponse, IInsertSubscriptionBody, IInsertSubscriptionResponse, IReturnSubscriptionRequestBody, IUploadDepositFileParams } from "../interfaces/subscription-actions.interface";

export const verificarUserAgentSAF = (user: string): Promise<BaseResponse> => {
    return httpClient(`fondos-publicos/permisos/verify_agent_saf?user=${user}`, {
        method: "get",
    });
}

export const getListStatus = (): Promise<BaseResponse<IGetListStatusResponse[]>> => {
    return httpClient("ffmm-saf/listar/listarEstados", {
        method: "get",
    });
}

export const getFMListSubscriptions = (params: Record<string, number>, body: IGetListSuscripcionesBody): Promise<BaseResponsePaginated<IMutualFundSubscription>> => {
    const { page = 1, size = 5 } = params;

    return httpClient(`ffmm-saf/detalles/getSuscripcionAll?page=${page}&size=${size}`, {
        method: "post",
        body
    });
};

export const aproveSubscriptionRequest = (body: IActionSubscriptionBody): Promise<BaseResponse> => {
    return httpClient("ffmm-saf/detalles/updEstadoSuscripcion", {
        method: "post",
        body
    });
};

export const getAvailableQuotas = (investmentFundCode: string, investmentDate: string): Promise<BaseResponse<IGetAvailableQuotasResponse>> => {
    return httpClient(`fondos-publicos/get-found-config-available-quotas?codigoFondo=${investmentFundCode}&fechaInversion=${investmentDate}`, {
        method: "get",
    });
};

export const returnSubscriptionRequest = (body: IReturnSubscriptionRequestBody): Promise<BaseResponse> => {
    return httpClient("ffmm-saf/devolverSuscripcion", {
        method: "post",
        body,
    });
};

export const downloadDocFirmado = (
    body: IDownloadDocFirmado
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    const tipoFile = "-SUSCRIPCION.";
    const fileName = body.codigoRegistro + tipoFile + body.fileExt;

    return httpClient(
        `ffmm-saf/documentos/downloadSuscripcion/${fileName}`,
        {
            method: "get",
            config: {
                responseType: "blob",
            },
            expectedType: "Blob",
        }
    );
};

export const downloadSubscriptionFile = (
    body: IDownloadSubscriptionContract
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(
        `ffmm-saf/documentos/generarSolicitudPdf?codReg=${body.codReg}`,
        {
            method: "get",
            config: {
                responseType: "blob",
            },
            expectedType: "Blob",
        }
    );
};

export const downloadCertificates = (fileName: string): Promise<{ data: Blob; headers: Record<string, string> }> => {

    return httpClient(
        `saf-certificados-participacion/download?fileName=${fileName}`,
        {
            method: "get",
            config: {
                responseType: "blob",
            },
            expectedType: "Blob",
        }
    );
};

export const signedDocUpload = (body: FormData): Promise<BaseResponse> => {
    return httpClient("ffmm-saf/documentos/saveFileLegal", {
        method: "post",
        body,
        config: {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        },
    });
};

export const getListCertificates = (regCode: string): Promise<BaseResponse<IGetListCertificates>> => {
    return httpClient(`saf-certificados-participacion/findByRegisterCode?regCode=${regCode}`, {
        method: "get",
    });
};

export const cancelSubscriptionRequest = (body: IActionSubscriptionBody): Promise<BaseResponse> => {
    return httpClient("ffmm-saf/detalles/updEstadoSuscripcion", {
        method: "post",
        body
    });
};

export const getDepositPreviewUrl = ({
  codDeposito,
  codRegistro,
  fileExt,
}: {
  codDeposito: string;
  codRegistro: string;
  fileExt: string;
}) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  return `${baseUrl}ffmm-saf/documentos/downloadDeposito/${codDeposito}/${codRegistro}/${fileExt}?view=true`;
};


export const downloadDeposit = (
    body: IDowndloadDeposit
): Promise<{ data: Blob; headers: Record<string, string> }> => {

    return httpClient(
        `ffmm-saf/documentos/downloadDeposito/${body.codDeposito}/${body.codRegistro}/${body.fileExt}`,
        {
            method: "get",
            config: {
                responseType: "blob",
            },
            expectedType: "Blob",
        }
    );
};

/** SERVICIO_4 - POST ffmm-saf/insertarSolicitud (nueva solicitud hija con monto actualizado) */
export const insertSubscriptionRequest = (body: IInsertSubscriptionBody): Promise<BaseResponse<IInsertSubscriptionResponse>> => {
    return httpClient("ffmm-saf/insertarSolicitud", {
        method: "post",
        body
    });
};

/** SERVICIO_7 - POST ffmm-saf/documentos/subirArchivoDeposito (subir nuevo voucher, multipart) */
export const uploadDepositFile = ({ codigoDeposito, codigoSolicitud, file }: IUploadDepositFileParams): Promise<BaseResponse> => {
    const formData = new FormData();
    formData.append("codigoDeposito", codigoDeposito);
    formData.append("codigoSolicitud", codigoSolicitud);
    formData.append("file", file);

    return httpClient("ffmm-saf/documentos/subirArchivoDeposito", {
        method: "post",
        body: formData,
        config: {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        },
    });
};


/** SERVICIO_6 - POST ffmm-saf/insertarDeposito (depósito de la devolución digital) */
export const insertDeposit = (body: IInsertDepositBody): Promise<BaseResponse<IInsertDepositResponse>> => {
    return httpClient("ffmm-saf/insertarDeposito", {
        method: "post",
        body
    });
};
