import httpClient from "@global/providers/HttpProvider/http.service";
import { DeleteMassPaymentOperationsRequest } from "../interfaces/request/delete-mass-payment-operations-request.interface";

const MASS_PAYMENT_OPERATION_BASE_PATH = 'gestion-pagos-st/gestion-pagos/procesamiento-masivo-pagos/operaciones';

interface DeleteMassPaymentOperationsResponse {
	message: string;
}

export const deleteMassPaymentOperations = (
	params: DeleteMassPaymentOperationsRequest
): Promise<DeleteMassPaymentOperationsResponse> => {
	return httpClient(`${MASS_PAYMENT_OPERATION_BASE_PATH}/eliminar`, {
		method: 'post',
		body: {
			ids: params.ids,
			userReg: params.userReg,
		},
	});
};