import { AxiosRequestConfig } from "axios";

export type HttpMethod = "get" | "post" | "put" | "delete" | "patch";

export interface HttpClientOptions {
  method?: HttpMethod;
  headers?: Record<string, string>;
  body?: unknown;
  params?: any;
  config?: AxiosRequestConfig;
  baseURL?: string;
  expectedType?: 'File' | 'Blob' | "Full";
  skipAuth?: boolean;
}