import { ShareholderDataJuridicalSchema } from "../schema/shareholder-data-juridical.schema";
import { ShareholderDataNaturalSchema } from "../schema/shareholder-data-natural.schema";

export const DEFAULT_VALUES_SHAREHOLDER_NATURAL: ShareholderDataNaturalSchema =
  {
    secuentialCode: 0,
    documentType: "",
    documentNumber: "",
    paternalSurname: "",
    maternalSurname: "",
    names: "",
    gender: "",
    maritalStatus: "",
    birthDate: "",
    countryOfBirth: "",
    nationality: "",
    countryOfResidence: "",
    address: "",
    percentageCapital: "",
    profession: "",
    occupation: "",
    charge: "",
    isPep: false,
    chargePep: "",
    company: "",
    hasFamilyLinkage: false,
    hasJuridicalLinkage: false,
    linkageFamily: [],
    linkageJuridical: [],
    institutionPep: "",
    relationshipWithLegalPerson: "",
    centerWork: "",
  };

export const DEFAULT_VALUES_SHAREHOLDER_JURIDICAL: ShareholderDataJuridicalSchema =
  {
    documentType: "",
    documentNumber: "",
    businessName: "",
    countryOfResidence: "",
    address: "",
    constitutionCountry: "",
    percentageCapital: "",
    secuentialCode: 0,
    phoneNumber: "",
    company: "",
  };
