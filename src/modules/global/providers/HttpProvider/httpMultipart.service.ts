import axios, { AxiosError } from "axios";
import { HttpClientOptions } from "./http.interface";
import {
  appendToken,
  handlePossibleError,
  handleSessionExpired,
} from "./interceptors";
import { extractErrorMessage, isNetworkError } from "./http.utils";

const multipartInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 1000000,
});

multipartInstance.interceptors.request.use(appendToken, (error) =>
  Promise.reject(error)
);
multipartInstance.interceptors.response.use(
  handlePossibleError,
  handleSessionExpired
);

export const httpClientMultipart = async <T>(
  endpoint: string,
  options: Omit<HttpClientOptions, "config">
): Promise<T> => {
  const { method = "post", body, baseURL } = options;
  try {
    const instance = baseURL
      ? (() => {
          const custom = axios.create({ baseURL, timeout: 1000000 });
          custom.interceptors.request.use(appendToken, (error) =>
            Promise.reject(error)
          );
          custom.interceptors.response.use(
            handlePossibleError,
            handleSessionExpired
          );
          return custom;
        })()
      : multipartInstance;

    const response = await instance.request({
      url: endpoint,
      method,
      data: body,
    });

    return response.data as T;
  } catch (error) {
    if (isNetworkError(error)) throw error;
    if (error instanceof AxiosError && error.response) {
      const errorMessage = await extractErrorMessage(error);
      throw {
        message: errorMessage,
        type: error.name,
        status: error.response.status,
      };
    }
    throw error;
  }
};