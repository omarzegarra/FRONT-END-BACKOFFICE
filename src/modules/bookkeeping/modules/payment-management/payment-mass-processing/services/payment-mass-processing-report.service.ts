import httpClient from "@global/providers/HttpProvider/http.service";
import { ExportMassPaymentOperationsReportRequest } from "../interfaces/request/export-mass-payment-operations-report-request.interface";

const MASS_PAYMENT_OPERATION_BASE_PATH = 'gestion-pagos-st/gestion-pagos/procesamiento-masivo-pagos/operaciones';

interface BlobResponse {
	data: Blob;
	headers: Record<string, string>;
}

interface ExportMassPaymentOperationsReportResponse {
	blob: Blob;
	filename: string;
}

const parseFilename = (contentDisposition?: string) => {
	if (!contentDisposition) {
		return 'reporte_masivo.xlsx';
	}

	const utf8Match = contentDisposition.match(/filename\*=UTF-8''([^;]+)/i);
	if (utf8Match?.[1]) {
		return decodeURIComponent(utf8Match[1]);
	}

	const defaultMatch = contentDisposition.match(/filename="?([^"]+)"?/i);
	if (defaultMatch?.[1]) {
		return defaultMatch[1];
	}

	return 'reporte_masivo.xlsx';
};

export const exportMassPaymentOperationsReport = async (
	params: ExportMassPaymentOperationsReportRequest
): Promise<ExportMassPaymentOperationsReportResponse> => {
	const response = await httpClient<BlobResponse>(
		`${MASS_PAYMENT_OPERATION_BASE_PATH}/reporte`,
		{
			method: 'post',
			expectedType: 'Blob',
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

	return {
		blob: response.data,
		filename: parseFilename(response.headers['content-disposition']),
	};
};