import httpClient from "@global/providers/HttpProvider/http.service";
import { IApproveCardInterface } from "../interface/approveCard.interface";
import { BaseResponse } from "@global/global.interface";
import { IFileApproveCompliance } from "../interface/filesApprove.interface";

export const postApproveCard = (
  body: IApproveCardInterface
): Promise<BaseResponse> => {
  return httpClient("ficha-cliente/aprobar", {
    method: "post",
    body,
  });
};

export const observeCustomer = (
  customerCode: string,
  company: string
): Promise<BaseResponse> => {
  return httpClient(
    `cumplimiento/observaciones/observar-cliente?codCliente=${customerCode}&codemp=${company}`,
    {
      method: "get",
    }
  );
};


export const getFilesApprovedCompliance = ({
  codCliente,
  codEmpresa,
}: {
  codCliente: string;
  codEmpresa: string;
}): Promise<BaseResponse<IFileApproveCompliance[]>> => {
  return httpClient(`cumplimiento/observaciones/files-aprobacion-compliance?codCliente=${codCliente}&codemp=${codEmpresa}`, {
    method: "get"
  });
};
