import { ProxyDataForm } from "../../proxy-data-juridical/schemas/proxy.schema";
import { ShareholderDataNaturalSchema } from "../schema/shareholder-data-natural.schema";

const buildLinkageId = (
  prefix: string,
  documentNumber: string,
  index: number,
) => `${prefix}-${documentNumber || "empty"}-${index}`;

export const mapProxyToShareholderNatural = (
  proxyData: ProxyDataForm,
): Partial<ShareholderDataNaturalSchema> => ({
  documentType: proxyData.documentType,
  documentNumber: proxyData.documentNumber,
  paternalSurname: proxyData.paternalSurname,
  maternalSurname: proxyData.maternalSurname,
  names: proxyData.names,
  gender: proxyData.gender,
  maritalStatus: proxyData.maritalStatus,
  birthDate: proxyData.birthDate ?? "",
  countryOfBirth: proxyData.countryOfBirth,
  nationality: proxyData.nationality,
  countryOfResidence: proxyData.countryOfResidence,
  address: proxyData.address,
  profession: proxyData.profession,
  occupation: proxyData.occupation,
  charge: proxyData.charge,
  isPep: proxyData.isPep,
  chargePep: proxyData.chargePep,
  institutionPep: proxyData.institutionPep,
  hasFamilyLinkage: proxyData.hasFamilyLinkage,
  hasJuridicalLinkage: proxyData.hasJuridicalLinkage,
  linkageFamily:
    proxyData.linkageFamily?.map((item, index) => ({
      id: item.id ?? buildLinkageId("family", item.documentNumber, index),
      documentType: item.documentType,
      documentNumber: item.documentNumber,
      paternalSurname: item.paternalSurname,
      maternalSurname: item.maternalSurname,
      names: item.names,
      parent: item.parent,
    })) ?? [],
  linkageJuridical:
    proxyData.linkageJuridical?.map((item, index) => ({
      id: item.id ?? buildLinkageId("juridical", item.documentNumber, index),
      documentType: item.documentType,
      documentNumber: item.documentNumber,
      socialReason: item.socialReason,
      percentage: item.percentage,
    })) ?? [],
});
