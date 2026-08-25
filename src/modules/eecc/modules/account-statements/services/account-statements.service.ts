import httpClient from "@global/providers/HttpProvider/http.service";
import { GenerateAccountStatementsRequest } from "../interfaces/account-statements.interface";

export const generateAccountStatement = (body: GenerateAccountStatementsRequest): Promise<Blob> => {
	return httpClient("eecc/download-eecc", {
		method: "post",
		body,
		config: {
			responseType: "blob",
		}
	});
};