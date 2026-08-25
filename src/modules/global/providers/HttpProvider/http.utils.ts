import { AxiosError } from "axios";

type ErrorResponse = {
	message?: string;
	mensaje?: string;
	codigoError?: string;
	errors?: Record<string, string[]>;
};

export type ErrorDetails = {
	message: string;
	codigoError?: string;
};

export const isNetworkError = (error: unknown): boolean =>
  (error as Error)?.message === "Failed to fetch";

export const parseErrorBlob = async (data: Blob): Promise<any> => {
  const text = await data.text();
  return JSON.parse(text);
};

export const extractErrorDetails = async (error: AxiosError<ErrorResponse>): Promise<ErrorDetails> => {
	const { data } = error.response!;
	if (data instanceof Blob) {
		const json = await parseErrorBlob(data);
		return {
			message: json?.message ?? json?.mensaje ?? "Error desconocido del servidor",
			codigoError: json?.codigoError,
		};
	}

	if (data?.message) return { message: data.message, codigoError: data.codigoError };
	if (data?.mensaje) return { message: data.mensaje, codigoError: data.codigoError };
	if (data?.errors) {
		const keys = Object.keys(data.errors);
		return { message: data.errors[keys[0]][0] };
	}

	return { message: "Error desconocido del servidor" };
};

export const extractErrorMessage = async (error: AxiosError<ErrorResponse>): Promise<string> => {
	const details = await extractErrorDetails(error);
	return details.message;
};
