import { getTokenFromCookie } from "@global/utils/cookies";
import { InternalAxiosRequestConfig } from "axios";

export const appendToken = async (
  config: InternalAxiosRequestConfig
): Promise<InternalAxiosRequestConfig> => {

  const skipAuth = (config.headers as any)?.skipAuth || false;

  if (skipAuth) {
    delete (config.headers as any).skipAuth;
    return config;
  }

  const token = await getTokenFromCookie();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
};


