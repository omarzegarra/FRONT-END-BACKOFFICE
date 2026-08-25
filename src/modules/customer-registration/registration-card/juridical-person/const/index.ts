import { GeneralDataJuridical } from "../modules/general-data-juridical/schemas/general-data-juridical.schema";

export const DEFAULT_FORM_BENEFICIARY_PATRIMONY = {
  index: "0",
  beneficiaryType: "",
  documentType: "",
  documentNumber: "",
  paternalSurname: "",
  maternalSurname: "",
  firstName: "",
};


export const GENERAL_DATA_JURIDICAL_DEFAULT_VALUES: GeneralDataJuridical = {
  company: "",
  typeProduct: "",
  
  constitutionCountry: "",
  accountType: "",
  otherAccountType: "",
  documentType: "",
  documentNumber: "",
  tinNumber: "",
  tinIndicator: "",
  tinDescription: "",
  socialReason: "",
  commercialName: "",
  inscriptionCountry: "",
  department: "",
  province: "",
  district: "",
  address: "",
  constitutionDate: "", 
  inscriptionNumber: "",
  corporateEmail: "",
  phoneNumber: "",

  startActivityDate: "", 
  economicActivity: "",
  developmentCountry: "",
  taxpayerState: "",
  taxpayerCondition: "",
  taxSituation: "",
  isRequiredUIF: "",
  complianceOfficer: "",
  isInstitutionalInvestor: "",

  // RiskProfile
  riskLevel: "",

  // InvestorProfile
  knowledgeAboutStockMarket: "",
  investorExperienceLevel: "",
  liquidityImportance: "",
  investmentPercentageOfNetWorth: "",
  riskTolerance: "",
  investmentHorizon: "",

  // ContactData
  names: "",
  paternalSurname: "",
  maternalSurname: "",
  email: "",
  phoneNumberPersonal: "",
}
