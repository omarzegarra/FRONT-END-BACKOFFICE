import { CompanyType, OriginFunds } from "@global/constants/enums";
import { StatementSourceFundsSchema } from "../schema/statement-source-funds.schema";
import { ISourceOfFundsBody } from "modules/customer-registration/interface/register-source-of-founds.interface";
import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { ActionCard } from "modules/customer-registration/enum";

interface Props {
  data: StatementSourceFundsSchema;
  clientCode: string;
  docNumber: string;
  docType: string;
  company: string;
  user: string;
  actionCard: "register" | "update";
}

export const CompanyTypeByCode: Record<string, string> = {
  "21": "SAB",
  "23": "SAF",
  "22": "ST",
  "66": "CORFID",
};

export const formatStatementFundsAdapter = ({
  clientCode,
  data,
  docNumber,
  docType,
  company,
  user,
  actionCard,
}: Props): ISourceOfFundsBody => {
  return {
    registro: actionCard === "register" ? ActionCard.REGISTER : ActionCard.UPDATE,
    codigoEmpresa: company,
    codCliente: clientCode,
    fondos: data.originFunds.map((item) => ({
      id: item,
      estado: data.policyTerms,
      obs: item === OriginFunds.OTHERS ? data.otherOption : "",
    })),
    perfilInversionista: data.typeProfile
      ? [
          {
            codigopregunta: data.typeProfile.split("-")[0],
            codigorespuesta: data.typeProfile.split("-")[1],
          },
        ]
      : [],
    operaciones:
      data.typeOperation.length > 0
        ? data.typeOperation.map((item) => ({
            id: item,
            estado: true,
          }))
        : [],
    tipoDocumento: docType,
    numDocumento: docNumber,
    tipoEnvioFirma: data.typeSignature,
    requiereRUT: data.hasRUT === "1" ? true : false,
    usuario: user,
    tieneExcepcion: data.exception === "1" ? true : false,
    motivoExcepcion: data.typeException,
    descMotivoExcepcion: data.otherException,
  };
};

export const formatByLaborSituation = (
  typeLaborSituation: string,
  data: ISelectOptionGlobal[]
): ISelectOptionGlobal[] => {
  return data.filter((item) => {
    if (typeLaborSituation === "1") {
      return item.value !== "2";
    } else if (typeLaborSituation === "2" || typeLaborSituation === "3") {
      return item.value !== "1";
    }

    return true;
  });
};
