import httpClient from "@global/providers/HttpProvider/http.service";
import { SyncMassPaymentOperationsRequest } from "../interfaces/request/sync-mass-payment-operations-request.interface";
import { SyncMassPaymentOperationsResponse } from "../interfaces/response/sync-mass-payment-operations-response.interface";

const MASS_PAYMENT_OPERATION_BASE_PATH = 'gestion-pagos-st/gestion-pagos/procesamiento-masivo-pagos/operaciones';

export const syncMassPaymentOperations = (
	params: SyncMassPaymentOperationsRequest
): Promise<SyncMassPaymentOperationsResponse> => {
	return httpClient(`${MASS_PAYMENT_OPERATION_BASE_PATH}/sincronizar`, {
		method: 'post',
		body: {
			codEmp: params.codEmp,
			userReg: params.userReg,
			ids: params.ids,
		},
	});
};