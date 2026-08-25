import { httpClientMultipart } from "@global/providers/HttpProvider/httpMultipart.service";
import { ExecuteMassPaymentBulkUploadRequest } from "../interfaces/request/execute-mass-payment-bulk-upload-request.interface";
import { MassPaymentBulkUploadExecutionResponse } from "../interfaces/response/mass-payment-bulk-upload-execution-response.interface";

const MASS_PAYMENT_OPERATION_BASE_PATH = 'gestion-pagos-st/gestion-pagos/procesamiento-masivo-pagos/operaciones';

export const executeMassPaymentBulkUpload = (
	params: ExecuteMassPaymentBulkUploadRequest
): Promise<MassPaymentBulkUploadExecutionResponse> => {
	const formData = new FormData();
	formData.append('codEmp', String(params.codEmp));
	formData.append('codigoBanco', String(params.codigoBanco));
	formData.append('codigoCuenta', String(params.codigoCuenta));
	formData.append('userReg', params.userReg);
	formData.append(
		'usarPlantillaActual',
		params.usarPlantillaActual ? 'true' : 'false'
	);

	if (params.nombreBanco?.trim()) {
		formData.append('nombreBanco', params.nombreBanco.trim());
	}

	params.files.forEach((file) => {
		formData.append('files', file);
	});

	return httpClientMultipart(
		`${MASS_PAYMENT_OPERATION_BASE_PATH}/carga-masiva/cargar`,
		{
			method: 'post',
			body: formData,
		}
	);
};