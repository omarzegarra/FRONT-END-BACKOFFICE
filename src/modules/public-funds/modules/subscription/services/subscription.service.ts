import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IDownloadListSubscriptionExcel, IGetAvailableQuotasResponse, IGetListCertificates, IGetListParticipantsRequest, IGetListParticipantsResponse, IGetListStatusResponse, IGetListSuscripcionesBody } from "../interfaces/subscription.interface";
import { IActionSubscriptionBody, IDowndloadDeposit, IDownloadDocFirmado, IDownloadSubscriptionContract } from "../interfaces/subscription-actions.interface";
import { IPublicFundSubscription } from "../../../interfaces/public-funds.interface";

export const getListParticipants = (body: IGetListParticipantsRequest): Promise<BaseResponse<IGetListParticipantsResponse[]>> => {
    return httpClient(`fondos-publicos/listar/participes?search=${body.search}&codUsu=${body.codUsu}`, {
        method: "get",
        body
    });
}

export const getListStatus = (): Promise<BaseResponse<IGetListStatusResponse[]>> => {
    return httpClient("fondos-publicos/listar/estados", {
        method: "get",
    });
}

export const getListSubscriptionsPropio = (params: Record<string, number>, body: IGetListSuscripcionesBody): Promise<BaseResponsePaginated<IPublicFundSubscription>> => {
    const { page = 1, size = 5 } = params;

    return httpClient(`fondos-publicos/colocador-propio/getSuscripcionAll?page=${page}&size=${size}`, {
        method: "post",
        body
    });
};

export const getListSubscriptionsTercero = (params: Record<string, number>, body: IGetListSuscripcionesBody): Promise<BaseResponsePaginated<IPublicFundSubscription>> => {
    const { page = 1, size = 5 } = params;

    return httpClient(`fondos-publicos/colocador-tercero/getSuscripcionAll?page=${page}&size=${size}`, {
        method: "post",
        body
    });
};

export const cancelSubscriptionRequest = (body: IActionSubscriptionBody): Promise<BaseResponse> => {
    return httpClient("fondos-publicos/inversiones/updEstadoSuscripcion", {
        method: "post",
        body
    });
};

export const downloadPropioSubscriptionFile = (
    body: IDownloadSubscriptionContract
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(
        `fondos-publicos/files/col-propio/downloadFile/${body.tipoDoc}/${body.codReg}`,
        {
            method: "get",
            config: {
                responseType: "blob",
            },
            expectedType: "Blob",
        }
    );
};

export const downloadTerceroSubscriptionFile = (
    body: IDownloadSubscriptionContract
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(
        `fondos-publicos/files/col-tercero/downloadFile/${body.tipoDoc}/${body.codReg}`,
        {
            method: "get",
            config: {
                responseType: "blob",
            },
            expectedType: "Blob",
        }
    );
};

export const downloadDocFirmado = (
    body: IDownloadDocFirmado
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    const tipoFile = body.tipoOpe == "C" ? "-TRANSFERENCIA." : "-SUSCRIPCION.";
    const fileName = body.codigoRegistro + tipoFile + body.fileExt;

    return httpClient(
        `fondos-publicos/files/download/${fileName}`,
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
    return httpClient("fondos-publicos/files/saveFileLegal", {
        method: "post",
        body,
        config: {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        },
    });
};

export const downloadDeposit = (
    body: IDowndloadDeposit
): Promise<{ data: Blob; headers: Record<string, string> }> => {

    return httpClient(
        `fondos-publicos/files/downloadDeposito/${body.codDeposito}/${body.codRegistro}/${body.fileExt}`,
        {
            method: "get",
            config: {
                responseType: "blob",
            },
            expectedType: "Blob",
        }
    );
};

export const verificarUserAgentSAF = (user: string): Promise<BaseResponse> => {
    return httpClient(`fondos-publicos/permisos/verify_agent_saf?user=${user}`, {
        method: "get",
    });
}

export const aproveSubscriptionRequest = (body: IActionSubscriptionBody): Promise<BaseResponse> => {
    return httpClient("fondos-publicos/inversiones/updEstadoSuscripcion", {
        method: "post",
        body
    });
};

export const getAvailableQuotas = (investmentFundCode: string, investmentDate: string): Promise<BaseResponse<IGetAvailableQuotasResponse>> => {
    return httpClient(`fondos-publicos/get-found-config-available-quotas?codigoFondo=${investmentFundCode}&fechaInversion=${investmentDate}`, {
        method: "get",
    });
};

export const returnSubscriptionRequest = (body: FormData): Promise<BaseResponse> => {
    return httpClient("fondos-publicos/devolverSuscripcion", {
        method: "post",
        body,
        config: {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        },
    });
};

export const getPermToExport = (user: string): Promise<BaseResponse<IGetAvailableQuotasResponse>> => {
    return httpClient(`fondos-publicos/permisos/verifyUserPermsExport?user=${user}`, {
        method: "get",
    });
};


export const downloadListSubscriptionsExcel = (
    body: IDownloadListSubscriptionExcel
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(
        `fondos-publicos/inversiones/exportar-excel`,
        {
            method: "post",
            body,
            config: {
                responseType: "blob",
            },
            expectedType: "Blob",
        }
    );
};

export const getListCertificates = (regCode: string): Promise<BaseResponse<IGetListCertificates>> => {
    return httpClient(`saf-certificados-participacion/findByRegisterCode?regCode=${regCode}`, {
        method: "get",
    });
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
  return `${baseUrl}fondos-publicos/files/downloadDeposito/${codDeposito}/${codRegistro}/${fileExt}?view=true`;
};