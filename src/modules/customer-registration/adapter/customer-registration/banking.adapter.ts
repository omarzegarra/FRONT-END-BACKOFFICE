import {
  IFoundAccountBank,
  IFoundAccountBankResponse,
} from "../../interface/response-customer-registration";

export const formatGetAccountBankData = (
  data: IFoundAccountBankResponse,
): IFoundAccountBank => ({
  name: data.nombres,
  typeAccount: data.tipoCta ?? "",
  numberAccount: data.nroCta,
  currency: data.moneda,
  financialEntity: data.entidadFinanciera.replace(/^0+/, ""),
});
