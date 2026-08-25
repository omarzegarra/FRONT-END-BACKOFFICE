import { CompanyType } from "@global/constants/enums";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useMultiCompanyStore } from "modules/customer-registration/registration-card/juridical-person/modules/investment-data-juridical/store/useMultiCompanyStore";
import { useStatementSourceFundsStore } from "modules/customer-registration/registration-card/natural-person/modules/statement-source-funds/store/useStatementSourceFundsStore";
import { useTypeAccountStore } from "modules/customer-registration/registration-card/person-type/store/useTypeAccountStore";
import { useTypeProductStore } from "modules/customer-registration/registration-card/product-type/store/useTypeProductStore";

export const useValidationAuthorizedData = () => {
  const hasRepresentation = useTypeAccountStore(
    (state) => state.initialValues.typeOption
  );
  if (hasRepresentation === "4" || hasRepresentation === "5" || hasRepresentation === "6") {
    return true;
  }
  return false;
};

export const useValidationInvestorProfile = () => {
  const typeProduct = useTypeProductStore(
    (state) => state.initialValues.typeProduct
  );
  const company = useCompanyStore((state) => state.company);
  if ((typeProduct === "2" || typeProduct === "3") && company === CompanyType.SAF) {
    return true;
  }
  return false;
};

export const useValidationExtraCardData = () => {
  const registerOtherCompany = useStatementSourceFundsStore(
    (state) => state.initialValues.registerOtherCompany
  );
  if(registerOtherCompany === "1") {
    return true;
  }
  return false;
};


export const useValidationMultipleCompany = () => {
  const registerOtherCompany = useMultiCompanyStore(
    (state) => state.hasMultiCompany);

  if(registerOtherCompany === "1") {
    return true;
  }
  
  return false;
};
