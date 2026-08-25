import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from "axios";
import { getTokenFromCookie } from "@global/utils/cookies";
import { HttpClientOptions } from "@global/providers/HttpProvider/http.interface";
import { handlePossibleError, handleSessionExpired } from "@global/providers/HttpProvider/interceptors";
import { extractErrorDetails, isNetworkError } from "@global/providers/HttpProvider/http.utils";

// PRUEBA acotada a register-orders (2026-08-21) — no es un cambio del httpClient global, así que
// si no funciona como se espera, revertir es borrar este archivo + el import en
// register-order.service.ts, sin tocar nada compartido.
//
// Por qué existe: getTokenFromCookie() es un Server Action ('use server', ver cookies.ts) — cada
// llamada del httpClient global hace un viaje redondo aparte al propio servidor de Next.js solo
// para leer la cookie httpOnly, ANTES de recién ahí mandar la request real al backend. Eso se vio
// en vivo como 2-3s de demora entre el click en el front y que la request apareciera en los logs
// del backend, en /ordenes/ordenes/preconfirmar.
//
// La cookie `token` se setea una sola vez en el login (setTokenCookie, useAuthorized.ts) y se
// borra una sola vez en el logout (removeTokenCookie) — nunca se rota a mitad de sesión (confirmado
// con grep: son los únicos 2 call sites). Por eso cachear el valor resuelto en memoria, durante la
// vida de la pestaña, es seguro: nunca puede quedar desincronizado con la cookie real hasta el
// logout, momento en el que la página redirige/recarga y este cache se pierde solo.
//
// Se cachea la PROMISE (no el valor ya resuelto) para que, si varias requests salen casi al mismo
// tiempo antes de que la primera resuelva, todas esperen la misma llamada al Server Action en vez
// de disparar una por cada una.
let cachedTokenPromise: Promise<string | null> | null = null;

const resolveCachedToken = (): Promise<string | null> => {
	if (!cachedTokenPromise) {
		cachedTokenPromise = getTokenFromCookie();
	}
	return cachedTokenPromise;
};

const appendCachedToken = async (
	config: InternalAxiosRequestConfig
): Promise<InternalAxiosRequestConfig> => {
	const skipAuth = (config.headers as any)?.skipAuth || false;

	if (skipAuth) {
		delete (config.headers as any).skipAuth;
		return config;
	}

	const token = await resolveCachedToken();

	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}

	return config;
};

let instance: AxiosInstance | null = null;

// Mismos response interceptors que el httpClient global (handlePossibleError/handleSessionExpired,
// importados, no duplicados) — el comportamiento de 401/sesión expirada queda idéntico al resto de
// la app. Solo el request interceptor (cómo se obtiene el token) es distinto.
const getInstance = (): AxiosInstance => {
	if (!instance) {
		instance = axios.create({
			baseURL: process.env.NEXT_PUBLIC_API_URL,
			timeout: 1000000,
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json, text/plain, application/x-www-form-urlencoded ,*/*",
			},
		});

		instance.interceptors.request.use(appendCachedToken, (error) => Promise.reject(error));
		instance.interceptors.response.use(handlePossibleError, handleSessionExpired);
	}
	return instance;
};

// Drop-in replacement de httpClient (mismo shape de opciones/retorno) — sin soporte de
// baseURL/expectedType Blob/File porque register-order.service.ts no los usa hoy (confirmado con
// grep); si algún llamado futuro los necesitara, replicar esa parte del httpClient global acá.
export const httpClientRegisterOrders = async <T>(
	endpoint: string,
	options: HttpClientOptions
): Promise<T> => {
	const { method = "get", body, params, config = {}, expectedType, skipAuth } = options;
	try {
		const response = await getInstance().request({
			url: endpoint,
			method,
			data: body,
			params,
			...config,
			headers: {
				...(config.headers || {}),
				skipAuth,
			},
		});

		if (expectedType === "Full") {
			return {
				data: response.data,
				status: response.status,
			} as T;
		}

		return response.data as T;
	} catch (error) {
		if (isNetworkError(error)) throw error;

		if (error instanceof AxiosError && error.response) {
			if (expectedType === "Full") {
				return {
					data: error.response.data,
					status: error.response.status,
				} as T;
			}

			const { message, codigoError } = await extractErrorDetails(error);
			throw {
				message,
				type: error.name,
				code: error.response.data?.code ?? null,
				status: error.response.status,
				codigoError,
				response: error.response.data,
			};
		}

		throw error;
	}
};

export default httpClientRegisterOrders;
