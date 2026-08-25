import { BaseResponse } from "@global/global.interface";
import { TipoCambioInfo } from "@global/interface/tipo-cambio.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getTipoCambioSunat = async (): Promise<TipoCambioInfo> => {
	const response = await httpClient<BaseResponse<TipoCambioInfo> | TipoCambioInfo>('/gestion-pagos-st/commons/tipo-cambio', {
		method: 'get',
	});

	const wrapped = response as BaseResponse<TipoCambioInfo>;
	if (wrapped?.data) {
		return wrapped.data;
	}

	return response as TipoCambioInfo;
};
