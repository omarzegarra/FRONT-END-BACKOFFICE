import { CompanyType, OriginFunds } from "@global/constants/enums";
import { StatementSourceFundsSchema } from "../../statement-source-funds/schema/statement-source-funds.schema";
import { IRegisterExtraCardRequest } from "../interface/register-extra-card.interface";
import { ExtraCardDataSchema } from "../schema/extraCardData.schema";
import { TypeCorilLinkageAccountSchema } from "modules/customer-registration/registration-card/person-type/schema/typeCorilLinkageAccount.schema";
import { TypeProductSchema } from "modules/customer-registration/registration-card/product-type/schema/typeProduct.schema";
import { NaturalInvestorProfileSchema } from "../../investor-profile/schema/natural-investor-profile.schema";
import { ActionCard } from "modules/customer-registration/enum";
interface IRegisterExtraCardData {
  data: ExtraCardDataSchema;
  sourceFunds: StatementSourceFundsSchema;
  corilLinkage: TypeCorilLinkageAccountSchema;
  investorProfile: NaturalInvestorProfileSchema;
  productType: TypeProductSchema;
  customerCode: string;
  company: string;
  user: string;
  docNumber: string;
  docType: string;
}

export const formatExtraCardAdapter = ({
  data,
  company,
  customerCode,
  docNumber,
  sourceFunds,
  docType,
  user,
  corilLinkage,
  productType,
  investorProfile,
}: IRegisterExtraCardData): IRegisterExtraCardRequest => {
  const profileInvestorSAF = [
    data.question1,
    data.question2,
    data.question3,
    data.question4,
    data.question5,
  ].map((item, index) => ({
    questionCode: String(index + 1),
    answerCode: item,
  }));

  const profileInvestorNatural = [
    investorProfile.question1,
    investorProfile.question2,
    investorProfile.question3,
    investorProfile.question4,
    investorProfile.question5,
  ].map((item, index) => ({
    questionCode: String(index + 1),
    answerCode: item,
  }));

  let bodyReturn: IRegisterExtraCardRequest = {
    registro: ActionCard.REGISTER,
    codigoCliente: customerCode,
    empresaActual: company,
    tipoDocumento: docType,
    numDocumento: docNumber,
    usuario: user,
    tipoEnvioFirma: data.typeSignature,
    requiereRUT: sourceFunds.hasRUT === "1" ? true : false,
    fondos: sourceFunds.originFunds.map((item) => ({
      id: item,
      estado: sourceFunds.policyTerms,
      obs: item === OriginFunds.OTHERS ? sourceFunds.otherOption : "",
    })),
    tieneExcepcion: data.exception === "1" ? true : false,
    motivoExcepcion: data.typeException,
    descMotivoExcepcion: data.otherException,
  };
  if (data.company.includes(CompanyType.SAF)) {
    bodyReturn = {
      ...bodyReturn,
      datosSAF: {
        fondoMutuos:
          data.typeProduct === "3" || data.typeProduct === "2" ? "1" : "0",
        fondoInversiones:
          data.typeProduct === "3" || data.typeProduct === "1" ? "1" : "0",
        vinculacion: data.hasCorilLinkageSAF,
        tipoVinculacion: data.typeCorilLinkageSAF,
        codigoFuncionario: data.promoter,
        perfilInversionista: profileInvestorSAF.map((item) => ({
          codigopregunta: item.questionCode,
          codigorespuesta: item.answerCode,
        })),
      },
    };
  } else if (company === CompanyType.SAF) {
    bodyReturn = {
      ...bodyReturn,
      datosSAF: {
        fondoMutuos:
          productType.typeProduct === "3" || productType.typeProduct === "2"
            ? "1"
            : "0",
        fondoInversiones:
          productType.typeProduct === "3" || productType.typeProduct === "1"
            ? "1"
            : "0",
        vinculacion: corilLinkage.hasVinculationCoril ? "1" : "0",
        tipoVinculacion: corilLinkage.vinculationCoril,
        codigoFuncionario: corilLinkage.officer,
        perfilInversionista: profileInvestorNatural.map((item) => ({
          codigopregunta: item.questionCode,
          codigorespuesta: item.answerCode,
        })),
      },
    };
  }

  if (data.company.includes(CompanyType.SAB)) {
    bodyReturn = {
      ...bodyReturn,
      datosSAB: {
        vinculacion: data.hasCorilLinkageSAB,
        tipoVinculacion: data.typeCorilLinkageSAB,
        codigoFuncionario: data.officer,
        perfilInversionista: [
          {
            codigopregunta: data.typeProfile.split("-")[0],
            codigorespuesta: data.typeProfile.split("-")[1],
          },
        ],
        operaciones:
          data.typeOperation.length > 0
            ? data.typeOperation.map((item) => ({
                id: item,
                estado: true,
              }))
            : [],
      },
    };
  } else if (company === CompanyType.SAB) {
    bodyReturn = {
      ...bodyReturn,
      datosSAB: {
        vinculacion: corilLinkage.hasVinculationCoril ? "1" : "0",
        tipoVinculacion: corilLinkage.vinculationCoril,
        codigoFuncionario: corilLinkage.officer,
        perfilInversionista: [
          {
            codigopregunta: sourceFunds.typeProfile.split("-")[0],
            codigorespuesta: sourceFunds.typeProfile.split("-")[1],
          },
        ],
        operaciones:
          sourceFunds.typeOperation.length > 0
            ? sourceFunds.typeOperation.map((item) => ({
                id: item,
                estado: true,
              }))
            : [],
      },
    };
  }

  if (data.company.includes(CompanyType.ST)) {
    bodyReturn = {
      ...bodyReturn,
      datosST: {
        vinculacion: data.hasCorilLinkageST,
        tipoVinculacion: data.typeCorilLinkageST,
        codigoFuncionario: "0",
      },
    };
  } else if (company === CompanyType.ST) {
    bodyReturn = {
      ...bodyReturn,
      datosST: {
        vinculacion: corilLinkage.hasVinculationCoril ? "1" : "0",
        tipoVinculacion: corilLinkage.vinculationCoril,
        codigoFuncionario: "0",
      },
    };
  }

  return bodyReturn;
};
