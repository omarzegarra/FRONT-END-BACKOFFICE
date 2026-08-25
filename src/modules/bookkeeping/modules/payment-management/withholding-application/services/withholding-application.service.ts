import httpClient from "@global/providers/HttpProvider/http.service";
import { SearchWithholdingClientsRequest } from "../interfaces/request/search-withholding-clients-request.interface";
import { PageResponse } from "../interfaces/response/page-response.interface";
import { WithholdingClient } from "../interfaces/response/withholding-client.interface";
import { GetWithholdingDocumentsRequest } from "../interfaces/request/get-withholding-documents-request.interface";
import { WithholdingDocument } from "../interfaces/response/withholding-document.interface";
import { GetWithholdingAppliedRequest } from "../interfaces/request/get-withholding-applied-request.interface";
import { WithholdingApplied } from "../interfaces/response/withholding-applied.interface";
import { ApplyWithholdingRequest } from "../interfaces/request/apply-withholding-request.interface";
import { DisapplyWithholdingRequest } from "../interfaces/request/disapply-withholding-request.interface";

const WITHHOLDING_BASE_PATH = 'gestion-pagos-st/gestion-pagos/retenciones';

export const searchWithholdingClients = async (
	params: SearchWithholdingClientsRequest
): Promise<PageResponse<WithholdingClient>> => {
	return httpClient(`${WITHHOLDING_BASE_PATH}/clientes?page=${params.page}&size=${params.size}`, {
		method: 'post',
		body: {
			codEmp: params.codEmp,
			codigoFideicomiso: params.codigoFideicomiso,
			nombreCliente: params.nombreCliente,
			tipoConsulta: params.tipoConsulta,
		},
	});
};

export const getWithholdingDocuments = async (
	payload: GetWithholdingDocumentsRequest
): Promise<PageResponse<WithholdingDocument>> => {
	return httpClient(`${WITHHOLDING_BASE_PATH}/documentos?page=${payload.page}&size=${payload.size}`, {
		method: 'post',
		body: {
			codigoCliente: payload.codigoCliente,
			nombreCliente: payload.nombreCliente,
			numeroDocumento: payload.numeroDocumento,
		},
	});
};

export const getWithholdingApplied = async (
	payload: GetWithholdingAppliedRequest
): Promise<PageResponse<WithholdingApplied>> => {
	return httpClient(`${WITHHOLDING_BASE_PATH}/aplicadas?page=${payload.page}&size=${payload.size}`, {
		method: 'post',
		body: {
			codigoCliente: payload.codigoCliente,
			nombreCliente: payload.nombreCliente,
			numeroDocumento: payload.numeroDocumento,
		},
	});
};

export const applyWithholding = async (
	payload: ApplyWithholdingRequest
): Promise<{ message: string }> => {
	return httpClient(`${WITHHOLDING_BASE_PATH}/procesar`, {
		method: 'post',
		body: payload,
	});
};

export const disapplyWithholding = async (
	payload: DisapplyWithholdingRequest
): Promise<{ message: string }> => {
	return httpClient(`${WITHHOLDING_BASE_PATH}/desaplicar`, {
		method: 'post',
		body: payload,
	});
};