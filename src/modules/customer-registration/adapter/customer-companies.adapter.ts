import { CompanyType } from "@global/constants/enums";
import {
  ICustomerCompanies,
  ICustomerCompaniesResponse,
} from "../interface/customer-companies.interface";

export const fortmatCustomerCompanies = (
  data: ICustomerCompaniesResponse[],
  company?: string[]
): ICustomerCompanies[] => {
  const filteredData = company
    ? data.filter((item) => !company.includes(String(item.codemp)))
    : data;

  return filteredData.map((item) => ({
    companyCode: item.codemp,
    companyName: item.nomemp,
    registrationDate: item.fechreg,
    registrationTime: item.horreg,
    registeredBy: item.usureg,
    modificationDate: item.fechmod,
    modificationTime: item.horamod,
    modifiedBy: item.usumod,
    isActive: item.estado,
    library: item.libreria,
    taxId: item.ruc,
    companyAddress: item.diremp,
    pointOfSaleCode: item.fempv,
    companyEmail: item.empcor,
    isHoldingCompany: item.flgsc,
    fileLibrary: item.libficha,
    businessPurpose: item.objsoc,
    contractDate: item.fecctt,
    registrationNumber: item.npreg,
    mainOffice: item.seder,
    shareCapital: item.capsoc,
    legalRepresentative: item.cabog,
    generalManager: item.cgeren,
    documentRoute: item.rutaptd,
    payrollAmount: item.valnom,
    bankDate: item.fbanc,
    groupCode: item.codgrupo,
    subgroupCode: item.codsubg,
    phoneNumber: item.telefono,
    billingCompany: item.empcobro,
    corporateClientCode: item.cclicorp,
    effectiveDate: item.fecffee,
    corporateDate: item.fcorp,
    email: item.emaile,
    website: item.paginase,
    functionalFlag: item.flgcfun,
    profileDate: item.fperfil,
    profileLibraryCode: item.libcperf,
    geoCode: item.ubigeo,
    logoPath: item.logoRuta,
    logoColor: item.logoColor,
  }));
};
