import { IBodyIsinRequest } from "../interfaces/request/body-value-letter.interface";

export const formatUpdateIsinNumberRequest = (data: Record<string, string | number>): IBodyIsinRequest => {
  return {
    codEmpresa: Number(data["companyCode"]) || 0,
    codCarta: Number(data["letterCode"] ?? ''),
    codValor: Number(data["valueCode"] ?? ''),
    isin: String(data["newIsin"] ?? ''),
    usu: String(data["mnemonic"] ?? ''),
  };
};
