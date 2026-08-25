import httpClient from "@global/providers/HttpProvider/http.service";
import { ListUnidentifiedBankDepositsRequest } from "../interfaces/request/list-unidentified-bank-deposits-request.interface";
import { ListUnidentifiedBankDepositsResponse } from "../interfaces/response/list-unidentified-bank-deposits-response.interface";
import { SearchPaymentApplicationClientsRequest } from "../interfaces/request/search-payment-application-clients-request.interface";
import { SearchPaymentApplicationClientsResponse } from "../interfaces/response/search-payment-application-clients-response.interface";
import { GetPaymentApplicationAssignmentRequest } from "../interfaces/request/get-payment-application-assignment-request.interface";
import { GetPaymentApplicationAssignmentResponse } from "../interfaces/response/get-payment-application-assignment-response.interface";
import { GetDepositCurrentDetailRequest } from "../interfaces/request/get-deposit-current-detail-request.interface";
import { DepositCurrentDetail } from "../interfaces/response/deposit-current-detail.interface";
import { SavePaymentApplicationAssignmentRequest } from "../interfaces/request/save-payment-application-assignment-request.interface";
import { PreviewPaymentApplicationDocumentsRequest } from "../interfaces/request/preview-payment-application-documents-request.interface";
import { PreviewPaymentApplicationDocumentsResponse } from "../interfaces/response/preview-payment-application-documents-response.interface";
import { GetPaymentApplicationClientDocumentsRequest } from "../interfaces/request/get-payment-application-client-documents-request.interface";
import { ApplyPaymentApplicationRequest } from "../interfaces/request/apply-payment-application-request.interface";

const PAYMENT_APPLICATION_BASE_PATH = 'gestion-pagos-st/gestion-pagos';

export const listUnidentifiedBankDeposits = async (
	params: ListUnidentifiedBankDepositsRequest
): Promise<ListUnidentifiedBankDepositsResponse> => {
	return httpClient(
		`${PAYMENT_APPLICATION_BASE_PATH}/depositos-no-identificados/listar?page=${params.page}&size=${params.size}`,
		{
			method: 'post',
			body: {
				codEmp: params.codEmp,
				fechaInicio: params.fechaInicio,
				fechaFin: params.fechaFin,
				numeroOperacion: params.numeroOperacion,
				banco: params.banco,
				moneda: params.moneda,
				cuenta: params.cuenta,
				cliente: params.cliente,
				estado: params.estado,
			},
		}
	);
};

export const searchPaymentApplicationClients = async (
	params: SearchPaymentApplicationClientsRequest
): Promise<SearchPaymentApplicationClientsResponse> => {
	return httpClient(
		`${PAYMENT_APPLICATION_BASE_PATH}/depositos-no-identificados/aplicacion/clientes?page=${params.page}&size=${params.size}`,
		{
			method: 'post',
			body: {
				codEmp: params.codEmp,
				codigoFideicomiso: params.codigoFideicomiso,
				nombreCliente: params.nombreCliente,
				codigoMoneda: params.codigoMoneda ?? null,
			},
		}
	);
};

export const getPaymentApplicationAssignment = async (
	payload: GetPaymentApplicationAssignmentRequest
): Promise<GetPaymentApplicationAssignmentResponse> => {
	return httpClient(`${PAYMENT_APPLICATION_BASE_PATH}/depositos-no-identificados/aplicacion/asignacion/obtener`, {
		method: 'post',
		body: payload,
	});
};

export const getDepositCurrentDetail = async (
	payload: GetDepositCurrentDetailRequest
): Promise<DepositCurrentDetail> => {
	return httpClient(`${PAYMENT_APPLICATION_BASE_PATH}/depositos-no-identificados/detalle/actual`, {
		method: 'post',
		body: payload,
	});
};

export const savePaymentApplicationAssignment = async (
	payload: SavePaymentApplicationAssignmentRequest
): Promise<void> => {
	await httpClient(`${PAYMENT_APPLICATION_BASE_PATH}/depositos-no-identificados/aplicacion/asignaciones`, {
		method: 'post',
		body: payload,
	});
};

export const previewPaymentApplicationDocuments = async (
	payload: PreviewPaymentApplicationDocumentsRequest
): Promise<PreviewPaymentApplicationDocumentsResponse> => {
	return httpClient(`${PAYMENT_APPLICATION_BASE_PATH}/depositos-no-identificados/aplicacion/documentos`, {
		method: 'post',
		body: payload,
	});
};

export const getPaymentApplicationClientDocuments = async (
	payload: GetPaymentApplicationClientDocumentsRequest
): Promise<PreviewPaymentApplicationDocumentsResponse['clientes'][number]> => {
	return httpClient(`${PAYMENT_APPLICATION_BASE_PATH}/depositos-no-identificados/aplicacion/cliente/documentos`, {
		method: 'post',
		body: payload,
	});
};

export const applyPaymentApplication = async (
	payload: ApplyPaymentApplicationRequest
): Promise<{ message: string }> => {
	return httpClient(`${PAYMENT_APPLICATION_BASE_PATH}/depositos-no-identificados/aplicacion/procesar`, {
		method: 'post',
		body: payload,
	});
};