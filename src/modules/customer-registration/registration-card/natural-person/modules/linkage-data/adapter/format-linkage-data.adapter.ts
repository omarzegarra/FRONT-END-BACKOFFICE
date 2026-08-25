import {
  IParentVinculationDataBody,
  IVinculationDataBody,
} from "modules/customer-registration/interface/register-vinculation-data.interface";
import { INITIAL_VALUES_PROXY_DATA_NATURAL } from "../../../const";
import { formatProxyDataNaturalAdapter } from "../../proxy-data-natural/adapter/format-proxy-data-natural.adapter";
import { PersonalDataSchema } from "../../holder-data/schema/personal-data.schema";
import { FormAdditionalDataSchema } from "../../holder-data/schema/form-aditonal-data.schema";
import { LinkageDataSchema } from "../schema/linkage-data.schema";
import { ActionCard } from "modules/customer-registration/enum";

interface ILinkageDataAdapter {
  generalData: PersonalDataSchema;
  linkageData: LinkageDataSchema;
  clientCode: string;
  vinculationCoril: string;
  company: string;
  mainCustomerPooled: string;
  actionCard: "register" | "update";
  userName: string;
  hasRepresentation?: string;
}

const formatParentsData = (data: LinkageDataSchema): IParentVinculationDataBody[] => {
  const clientId = 43319;

  const individuals = (data.arrayLinkageFamily ?? []).map(fam => ({
    relationCode: fam.relationshipType,
    relatedClientId: clientId,
    managementType: "P",
    personType: "1", // Persona natural
    documentNumber: fam.documentNumber,
    firstName: fam.firstName,
    maternoLastName: fam.maternalLastName,
    paternoLastName: fam.paternalLastName,
    vinculo: fam.relationshipType,
    tipoDocumentoPariente: fam.documentType,
  }));

  const companies = (data.arrayLinkageJuridical ?? []).map(jur => ({
    relationCode: "0",
    relatedClientId: clientId,
    managementType: "P",
    personType: "2", // Persona jurídica
    documentNumber: jur.ruc,
    companyName: jur.businessName,
    participacion: jur.participationPercentage,
    vinculo: jur.vinculation,
    tipoDocumentoPariente: "6",
  }));

  // typeLinkage:
  // 1 -> Solo familiares
  // 2 -> Solo empresas
  // 3 -> Ambos

  if (data.typeLinkage === "1") {
    return individuals;
  }

  if (data.typeLinkage === "2") {
    return companies;
  }

  if (data.typeLinkage === "3") {
    return [...individuals, ...companies];
  }

  return [];
};

export const formatLinkageDataAdapter = ({
  generalData,
  linkageData,
  clientCode,
  vinculationCoril,
  company,
  mainCustomerPooled,
  actionCard,
  userName,
  hasRepresentation = "0"
}: ILinkageDataAdapter): IVinculationDataBody => {
  return {
    registro: actionCard === "register" ? ActionCard.REGISTER : ActionCard.UPDATE,
    apoderado: formatProxyDataNaturalAdapter(INITIAL_VALUES_PROXY_DATA_NATURAL),
    cargoPublica: linkageData.publicEntityPosition,
    codCliente: clientCode,
    entidadPublica: linkageData.publicEntity,
    email: linkageData.email,
    hasApoderado: ["4", "5", "6"].includes(hasRepresentation) ? "1" : "0",
    institucional: linkageData.isInstitutionalInvestor,
    laborpublica: linkageData.hasPublicFunctions,
    numeroDocumento: generalData.docNumber,
    parientes: linkageData.isPEP === "1" ? formatParentsData(linkageData) : [],
    pep: linkageData.isPEP,
    telefono: linkageData.phone,
    tipoDocumento: generalData.docType,
    tipoVinculacion: vinculationCoril,
    codigoEmpresa: company,
    principal: !mainCustomerPooled
      ? "1" 
      : mainCustomerPooled === generalData.docNumber
        ? "1"
        : "0",
    usuario: userName,    
  };
};
