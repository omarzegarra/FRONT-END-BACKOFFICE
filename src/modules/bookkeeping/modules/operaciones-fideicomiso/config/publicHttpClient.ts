import { HttpClientOptions } from "@global/providers/HttpProvider/http.interface";
import { appendToken } from "@global/providers/HttpProvider/interceptors";
import axios from "axios";

const publicAxiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    timeout: 1000000,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/plain, */*",
    },
});

export const publicHttpClient = <T>(
    endpoint: string,
    options: HttpClientOptions & { token?: string }
): Promise<T> => {
    const { method = "get", body, config, baseURL, token, expectedType } = options;

    const instance = baseURL
        ? axios.create({
            baseURL,
            timeout: 1000000,
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json, text/plain, */*",
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            ...(expectedType === "Blob" ? { responseType: "blob" } : {}),
        })
        : publicAxiosInstance;

    return instance.request({
        url: endpoint,
        method,
        data: body,
        ...config,
        headers: {
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...config?.headers,
        }
    }).then((res) => {
        if (expectedType === "Blob") {
            return {
                data: res.data,
                headers: res.headers,
            } as T;
        }
        return res.data as T;
    });
};