import httpClient from "@global/providers/HttpProvider/http.service";
import { ListCreditBalancesRequest } from "../interfaces/request/list-credit-balances-request.interface";
import { ListCreditBalancesResponse } from "../interfaces/response/list-credit-balances-response.interface";
import { GetPaymentApplicationClientDocumentsRequest } from "../../payment-application/interfaces/request/get-payment-application-client-documents-request.interface";
import { PreviewPaymentApplicationDocumentsResponse } from "../../payment-application/interfaces/response/preview-payment-application-documents-response.interface";
import { ApplyCreditBalanceRequest } from "../interfaces/request/apply-credit-balance-request.interface";

const BASE_PATH = '/gestion-pagos-st/gestion-pagos/vueltos';

export const listCreditBalances = async (
        params: ListCreditBalancesRequest
): Promise<ListCreditBalancesResponse> => {
        return httpClient(`${BASE_PATH}/listar?page=${params.page}&size=${params.size}`, {
                method: 'post',
                body: {
                        codigoCliente: params.codigoCliente ?? null,
                        ruc: params.ruc ?? null,
                        codigoBanco: params.codigoBanco ?? null,
                        numeroOperacion: params.numeroOperacion ?? null,
                        codigoMoneda: params.codigoMoneda ?? null,
                        textoBusqueda: params.textoBusqueda ?? null,
                },
        });
};

export const getCreditBalanceClientDocuments = async (
        payload: GetPaymentApplicationClientDocumentsRequest
): Promise<PreviewPaymentApplicationDocumentsResponse['clientes'][number]> => {
        return httpClient(`${BASE_PATH}/documentos`, {
                method: 'post',
                body: payload,
        });
};

export const applyCreditBalance = async (
        payload: ApplyCreditBalanceRequest
): Promise<{ message: string }> => {
        return httpClient(`${BASE_PATH}/aplicar`, {
                method: 'post',
                body: payload,
        });
};