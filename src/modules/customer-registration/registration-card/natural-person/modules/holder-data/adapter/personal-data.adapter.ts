import { IRegisterPersonalDataBody } from "modules/customer-registration/interface/register-personal-data.interface";
import { PersonalDataSchema } from "../schema/personal-data.schema";
import { CompanyType } from "@global/constants/enums";
import { CustomerParticipant } from "modules/customer-registration/registration-card/percentege-participation/schema/pooled-customers.schema";
import { TypeAccountSchema } from "modules/customer-registration/registration-card/person-type/schema/typeAccount.schema";
import { TypeCorilLinkageAccountSchema } from "modules/customer-registration/registration-card/person-type/schema/typeCorilLinkageAccount.schema";

interface IFormatPersonalDataAdapter {
  userCode: string;
  userName: string;
  companyCode: string;
  typeAccount: TypeAccountSchema;
  typeProduct: string;
  corilLinkage: TypeCorilLinkageAccountSchema;
  clientCode?: string;
  personalData: Partial<PersonalDataSchema>;
  pooledCustomer?: CustomerParticipant;
  pooledCustomerDocument?: string;
}

export const formatPersonalDataAdapter = ({
  clientCode,
  personalData,
  companyCode,
  typeAccount,
  pooledCustomer,
  pooledCustomerDocument,
  userCode,
  userName,
  typeProduct,
  corilLinkage,
}: IFormatPersonalDataAdapter): IRegisterPersonalDataBody => {
  let fondoMutuos = "0";
  let fondoInversiones = "0";

    if (typeProduct === "1") {
      fondoInversiones = "1";
      fondoMutuos = "0";
    } else if (typeProduct === "2") {
      fondoInversiones = "0";
      fondoMutuos = "1";
    } else if (typeProduct === "3") {
      fondoInversiones = "1";
      fondoMutuos = "1";
    }

  return {
    registro: clientCode ? "U" : "S",
    codigoCliente: !clientCode ? null : clientCode,
    apellidoPat: personalData?.paternalSurname || "",
    apellidoMat: personalData?.maternalSurname || "",
    nombres: personalData?.firstName || "",
    tipoDocumento: personalData.docType,
    nroDocumento: personalData.docNumber,
    codigoEmpresa: companyCode,
    funcionario: corilLinkage.officer ? corilLinkage.officer : "0",
    codigoTipoCuentaCliente: typeAccount.typeOption,
    fondoMutuos: fondoMutuos,
    fondoInversiones: fondoInversiones,
    porcentajeParticipacion: !pooledCustomer.percentage
      ? "100"
      : pooledCustomer.percentage,
    principal:
      typeAccount.typeAccount === "1"
        ? "1"
        : pooledCustomerDocument === personalData.docNumber
        ? "1"
        : "0",
    efectosTributarios: "0",
    envioFicha: corilLinkage.policyTerms ? "1" : "0",
    modalidadColocacion: "1",
    vinculacion: corilLinkage.hasVinculationCoril ? "1" : "0",
    tipoVinculacion: corilLinkage.vinculationCoril
      ? corilLinkage.vinculationCoril
      : "",
    nroRuc: personalData.rucNumber ? personalData.rucNumber : "",
    acptPdpr: corilLinkage.policyProtection,
    aceptaPd: corilLinkage.addons,
    codigoUsuario: Number(userCode),
    usuario: userName,
  };
};
