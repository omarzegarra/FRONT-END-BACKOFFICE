import httpClient from "@global/providers/HttpProvider/http.service";
import { ListMassPaymentOperationsRequest } from "../interfaces/request/list-mass-payment-operations-request.interface";
import { ListMassPaymentOperationsResponse } from "../interfaces/response/list-mass-payment-operations-response.interface";

const MASS_PAYMENT_OPERATION_BASE_PATH = 'gestion-pagos-st/gestion-pagos/procesamiento-masivo-pagos/operaciones';

export const listMassPaymentOperations = async (
	params: ListMassPaymentOperationsRequest
): Promise<ListMassPaymentOperationsResponse> => {
	return httpClient(
		`${MASS_PAYMENT_OPERATION_BASE_PATH}/listar?page=${params.page}&size=${params.size}`,
		{
			method: 'post',
			body: {
				codEmp: params.codEmp,
				fechaInicio: params.fechaInicio,
				fechaFin: params.fechaFin,
				codigoBanco: params.codigoBanco,
				codigoCuenta: params.codigoCuenta,
				tipoCarga: params.tipoCarga,
				estado: params.estado,
			},
		}
	);
};