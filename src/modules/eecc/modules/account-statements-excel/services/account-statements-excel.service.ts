import httpClient from "@global/providers/HttpProvider/http.service";
import { GenerateAccountStatementseExcelRequest } from "../interfaces/account-statements-excel.interface";

export const generateAccountExcelStatement = (body: GenerateAccountStatementseExcelRequest): Promise<Blob> => {
    return httpClient("eecc/download-eecc-excel", {
        method: "post",
        body,
        config: {
            responseType: "blob",
        }
    });
};