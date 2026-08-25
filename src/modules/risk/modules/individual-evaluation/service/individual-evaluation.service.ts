import httpClient from "@global/providers/HttpProvider/http.service";
import { IRegisterIndividualEvaluationBody } from "../interface/request/register-individual-evaluation.interface";
import { BaseResponse } from "@global/global.interface";
import { IProcessClientResponse } from "../interface/response/process-client.interface";

export const registerIndividualEvaluationService = (
  body: IRegisterIndividualEvaluationBody
): Promise<BaseResponse<{ riskId: number }>> => {
  return httpClient("risk/registrar", {
    method: "post",
    body,
  });
};

export const processClient = (riskId: string):Promise<BaseResponse<IProcessClientResponse>> => {
  return httpClient("procesoMasivo/procesarClienteFifo", {
    method: "post",
    body: {
      riskId,
    },
  });
}


// export const descargarDocumentoPdf= (riskId:string):Promise<Blob>=>{
// 	return httpClient("risk-rating/pdf", {
// 		method: "post",
// 	 body: {
//       riskId,
//     },
// 	});
// }

export const descargarDocumentoPdf = async (riskId: string): Promise<Blob> => {
  const response = await httpClient<{ data: Blob; headers: any }>(
    "risk-rating/pdf",
    {
      method: "post",
      body: { riskId },
      expectedType: "Blob",
    }
  );

  // Asegurar que sea un Blob válido con el tipo correcto
  const blob = response.data instanceof Blob
    ? response.data
    : new Blob([response.data], { type: "application/pdf" });

  return blob;
};


