import { IRegisterJuridicalBeneficiaryDataBody } from "modules/customer-registration/interface/register-juridical-beneficiary-data.interface";
import { BeneficiaryDataForm } from "../schemas/beneficiary-data.schema";
import { formatDateDDMMYYYYString } from "@global/utils/formatDate";
import { CompanyType } from "@global/constants/enums";

const RELATED_CLIENT_ID = 43319; // ⚠️ dinámico idealmente

export const mapBeneficiaryFormToApi = (
  formData: BeneficiaryDataForm,
  codigoCliente: string,
  userName: string,
): IRegisterJuridicalBeneficiaryDataBody => {

  const empresa = formData.company as CompanyType;
  const parientes = buildParientes(formData);

  return {
    secuencialRel: String(formData.secuentialCode || "0"),
    codigoCliente,
    codigoEmpresa: empresa,
    codigoRelacionado: formData.relationshipWithLegalPerson || "",

    tipoBeneficiario: formData.beneficiaryType || "",

    tipoDoc: formData.documentType,
    nroDoc: formData.documentNumber,

    apePat: formData.paternalSurname,
    apeMat: formData.maternalSurname,
    nombres: formData.names,

    // ================= SAF (COMPLETO) =================
    fechNacimiento: formatSafeDate(formData.birthDate),

    paisNacimiento:
      empresa === CompanyType.SAF
        ? formData.nationality
        : "",

    nacionalidad:
      empresa === CompanyType.SAF
        ? formData.nationality
        : "",

    paisDomicilio:
      empresa !== CompanyType.SAB
        ? formData.countryOfResidence || ""
        : "",

    direccionResidencia:
      empresa === CompanyType.SAF
        ? formData.address || ""
        : "",

    telefono:
      empresa === CompanyType.SAF
        ? formData.phone || ""
        : "",

    email:
      empresa === CompanyType.SAF
        ? formData.email || ""
        : "",

    estadoCivil:
      empresa === CompanyType.SAF
        ? formData.maritalStatus || ""
        : "",

    // ================= CONYUGE SOLO SAF =================
    conyugeTipoDoc:
      empresa === CompanyType.SAF ? formData.documentTypeSpouse || "" : "",

    conyugeNroDoc:
      empresa === CompanyType.SAF ? formData.documentNumberSpouse || "" : "",

    conyugeApePat:
      empresa === CompanyType.SAF ? formData.paternalSurnameSpouse || "" : "",

    conyugeApeMat:
      empresa === CompanyType.SAF ? formData.maternalSurnameSpouse || "" : "",

    conyugeNombres:
      empresa === CompanyType.SAF ? formData.namesSpouse || "" : "",

    conyugeFechNacimiento:
      empresa === CompanyType.SAF ? formatSafeDate(formData.birthDateSpouse) : "",

    regpatrimonial:
      empresa === CompanyType.SAF ? formData.maritalRegime || "" : "",

    // ================= ST (PEP) =================
    esPep:
      empresa === CompanyType.ST
        ? parientes.length > 0 ? "1" : "0"
        : "0",

    cargoPep:
      empresa === CompanyType.ST
        ? formData.chargePep || ""
        : "",

    institucion:
      empresa === CompanyType.ST
        ? formData.institutionPep || ""
        : "",

    // ================= PARIENTES SOLO ST =================
    parientes:
      empresa === CompanyType.ST ? parientes : [],
    usuario: userName,
  };
};


// ================= PARIENTES =================
const buildParientes = (data: BeneficiaryDataForm) => {
  const family =
    data.hasFamilyLinkage && data.linkageFamily?.length
      ? data.linkageFamily.map((f) => ({
          relationCode: f.parent,
          relatedClientId: RELATED_CLIENT_ID,
          managementType: "B",
          personType: "1",
          vinculo: f.parent,

          tipoDocumento: f.documentType,
          numeroDocumento: f.documentNumber,

          apellidoPaterno: f.paternalSurname,
          apellidoMaterno: f.maternalSurname,
          nombres: f.names,
        }))
      : [];

  const juridical =
    data.hasJuridicalLinkage && data.linkageJuridical?.length
      ? data.linkageJuridical.map((j) => ({
          relationCode: "0",
          relatedClientId: RELATED_CLIENT_ID,
          managementType: "B",
          personType: "2",
          vinculo: "0",

          tipoDocumento: j.documentType,
          numeroDocumento: j.documentNumber,

          companyName: j.socialReason,
          participacion: String(j.percentage),
        }))
      : [];

  return [...family, ...juridical];
};


// ================= HELPERS =================
const formatSafeDate = (date?: string) => {
  if (!date) return "";
  return formatDateDDMMYYYYString(date);
};