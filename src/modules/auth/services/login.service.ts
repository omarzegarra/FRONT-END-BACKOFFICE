import httpClient from "@global/providers/HttpProvider/http.service";
import { GetProfile } from "../interface/login.interface";
import { GetProfileSchema } from "../schema/login.schema";

export const getProfile = (body: GetProfileSchema): Promise<GetProfile> => {
	return httpClient("login/perfil", {
		method: "post",
		body
	});
}

export const logoutProfile = (body: {}): Promise<void> => {
	return httpClient("logout", {
		method: "post",
		body,
		baseURL: process.env.NEXT_PUBLIC_API_URL_AUTHORIZATION,
		headers: {
			Authorization: ``,
		}
	});
}
