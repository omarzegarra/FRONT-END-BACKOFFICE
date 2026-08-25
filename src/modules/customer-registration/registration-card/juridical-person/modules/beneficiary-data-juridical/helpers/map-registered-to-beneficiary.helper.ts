import { ProxyDataForm } from "../../proxy-data-juridical/schemas/proxy.schema";
import { ShareholderDataNaturalSchema } from "../../shareholder-data/schema/shareholder-data-natural.schema";
import { BeneficiaryDataForm } from "../schemas/beneficiary-data.schema";

const buildLinkageId = (
  prefix: string,
  documentNumber: string,
  index: number,
) => `${prefix}-${documentNumber || "empty"}-${index}`;

const mapLinkageFamily = (linkageFamily) =>
  linkageFamily?.map((item, index) => ({
    id: item.id ?? buildLinkageId("family", item.documentNumber, index),
    documentType: item.documentType,
    documentNumber: item.documentNumber,
    paternalSurname: item.paternalSurname,
    maternalSurname: item.maternalSurname,
    names: item.names,
    parent: item.parent,
  })) ?? [];

const mapLinkageJuridical = (linkageJuridical) =>
  linkageJuridical?.map((item, index) => ({
    id: item.id ?? buildLinkageId("juridical", item.documentNumber, index),
    documentType: item.documentType,
    documentNumber: item.documentNumber,
    socialReason: item.socialReason,
    percentage: item.percentage,
  })) ?? [];

/**
 * Construye los valores del beneficiario a partir de una persona ya registrada
 * como apoderado (proxy) y/o accionista natural (shareholder).
 *
 * - El proxy tiene prioridad en los campos comunes y es la única fuente de
 *   correo y celular (el formulario de accionista no captura esos datos).
 * - El accionista aporta la relación con la persona jurídica.
 * - Los datos PEP (isPep, cargo/institución y vinculaciones) se copian para que
 *   se autocompleten cuando la empresa es ST.
 */
export const mapRegisteredToBeneficiary = ({
  proxy,
  shareholder,
}: {
  proxy?: ProxyDataForm;
  shareholder?: ShareholderDataNaturalSchema;
}): Partial<BeneficiaryDataForm> => {
  const base = proxy ?? shareholder;
  if (!base) return {};

  const linkageFamily = proxy?.linkageFamily ?? shareholder?.linkageFamily;
  const linkageJuridical =
    proxy?.linkageJuridical ?? shareholder?.linkageJuridical;

  return {
    documentType: base.documentType,
    documentNumber: base.documentNumber,
    paternalSurname: base.paternalSurname,
    maternalSurname: base.maternalSurname,
    names: base.names,
    birthDate: base.birthDate ?? "",
    nationality: base.nationality,
    countryOfResidence: base.countryOfResidence,
    address: base.address,
    maritalStatus: base.maritalStatus,
    relationshipWithLegalPerson: shareholder?.relationshipWithLegalPerson,
    phone: proxy?.phone,
    email: proxy?.email,
    isPep: base.isPep,
    chargePep: base.chargePep,
    institutionPep: base.institutionPep,
    hasFamilyLinkage: base.hasFamilyLinkage,
    hasJuridicalLinkage: base.hasJuridicalLinkage,
    linkageFamily: mapLinkageFamily(linkageFamily),
    linkageJuridical: mapLinkageJuridical(linkageJuridical),
  };
};
