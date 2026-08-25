import axios, { AxiosError, AxiosInstance, ResponseType } from "axios";
import { HttpClientOptions } from "./http.interface";
import {
  appendToken,
  handlePossibleError,
  handleSessionExpired,
} from "./interceptors";
import { extractErrorDetails, isNetworkError } from "./http.utils";

const axiosInstances: { [key: string]: AxiosInstance; } = {};

const getAxiosInstance = (baseURL: string, expectedType?: "File" | "Blob" | "Full") => {
  let accept =
    "application/json, text/plain, application/x-www-form-urlencoded ,*/*";
  let responseType: ResponseType = "json";

  if (expectedType === "File" || expectedType === "Blob") {
    accept = "application/octet-stream";
    responseType = "blob";
  }

  if (!axiosInstances[baseURL]) {
    const instance = axios.create({
      baseURL,
      timeout: 1000000,
      headers: {
        "Content-Type": "application/json",
        Accept: accept,
      },
      responseType,
    });

    instance.interceptors.request.use(appendToken, (error) => {
      return Promise.reject(error);
    });
    instance.interceptors.response.use(
      handlePossibleError,
      handleSessionExpired
    );

    axiosInstances[baseURL] = instance;
  }
  return axiosInstances[baseURL];
};

const defaultInstance = getAxiosInstance(process.env.NEXT_PUBLIC_API_URL);

export class ExceptionHttpError extends Error {
  type!: string;
  status!: number;
  constructor(message: string, type: string, status: number) {
    super(message);
    this.type = type;
    this.status = status;
    this.stack = "ExceptionHttpError";
  }
}

export const httpClient = async <T>(
  endpoint: string,
  options: HttpClientOptions
): Promise<T> => {
  const { method = "get", body, params, config = {}, baseURL, expectedType, skipAuth } = options;
  try {
    const instance = baseURL
      ? getAxiosInstance(baseURL, expectedType)
      : defaultInstance;

   const response = await instance.request({
      url: endpoint,
      method,
      data: body,
      params,
      ...config,
      headers: {
        ...(config.headers || {}),
        skipAuth,
      },
      ...(expectedType === "Blob" || expectedType === "File"
        ? { responseType: "blob" as ResponseType }
        : {}),
    });

    // Si esperas un blob, devuelve también los headers
    if (expectedType === "Blob") {
      return {
        data: response.data,
        headers: response.headers,
        status: response.status,
      } as T;
    }

    if (expectedType === "Full") {
      return {
        data: response.data,
        status: response.status,
      } as T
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

export default httpClient;
