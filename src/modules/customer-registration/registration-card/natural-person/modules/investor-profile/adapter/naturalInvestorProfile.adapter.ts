import { ActionCard } from "modules/customer-registration/enum";
import { IInvestorNaturalProfileBody } from "modules/customer-registration/interface/investor-profile-data.interface";
import { NaturalInvestorProfileSchema } from "../schema/natural-investor-profile.schema";

interface Props extends NaturalInvestorProfileSchema {
  clientCode: string;
  company: string;
  actionCard: "register" | "update";
  documentType: string;
  documentNumber: string;
  userName: string;
}

export const formatInvestorNaturalProfileAdapter = (
  data: Props
): IInvestorNaturalProfileBody => {
  const { userName,clientCode, company, actionCard, documentType, documentNumber, ...res } = data;

  return {
    registro: actionCard === "register" ? ActionCard.REGISTER : ActionCard.UPDATE,
    tipoDocumento: documentType,
    numeroDocumento: documentNumber,
    codigoCliente: clientCode,
    company: company,
    usuario:userName,
    perfilInversionista: Object.entries(res).map(([key, value], index) => ({
      codigopregunta: String(index + 1),
      codigorespuesta: value,
    })),
  };
};
