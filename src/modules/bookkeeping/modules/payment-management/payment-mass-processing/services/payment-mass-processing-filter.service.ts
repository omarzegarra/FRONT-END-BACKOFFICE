import httpClient from "@global/providers/HttpProvider/http.service";
import { BancoFilterResponse, CuentaBancariaFilterResponse, FideicomisoFilterResponse } from "../interfaces/response/payment-mass-processing-filter.interface";

const MASS_PAYMENT_FILTER_BASE_PATH = 'gestion-pagos-st/gestion-pagos/procesamiento-masivo-pagos/filtros';
const DEFAULT_FIDEICOMISO_CODE = 22;

export const listMassPaymentFideicomisos = async (): Promise<
	FideicomisoFilterResponse[]
> => {
	return httpClient(`${MASS_PAYMENT_FILTER_BASE_PATH}/fideicomisos`, {
		method: 'get',
		params: {
			codEmp: DEFAULT_FIDEICOMISO_CODE,
		},
	});
};

export const listMassPaymentBancos = async (
	codEmp: number
): Promise<BancoFilterResponse[]> => {
	return httpClient(`${MASS_PAYMENT_FILTER_BASE_PATH}/bancos`, {
		method: 'get',
		params: { codEmp },
	});
};

export const listMassPaymentCuentas = async (
	codEmp: number,
	codigoBanco?: number
): Promise<CuentaBancariaFilterResponse[]> => {
	return httpClient(`${MASS_PAYMENT_FILTER_BASE_PATH}/cuentas`, {
		method: 'get',
		params: {
			codEmp,
			codigoBanco,
		},
	});
};