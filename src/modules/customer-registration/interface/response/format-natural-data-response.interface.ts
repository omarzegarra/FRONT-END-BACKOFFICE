import { BankDataSchema } from "modules/customer-registration/registration-card/natural-person/modules/banking-data/schema/bank-data-schema";
import { EmploymentDataSchema } from "modules/customer-registration/registration-card/natural-person/modules/employment-data/schema/employment-data.schema";
import { FormAdditionalDataSchema } from "modules/customer-registration/registration-card/natural-person/modules/holder-data/schema/form-aditonal-data.schema";
import { PersonalDataSchema } from "modules/customer-registration/registration-card/natural-person/modules/holder-data/schema/personal-data.schema";
import { NaturalInvestorProfileSchema } from "modules/customer-registration/registration-card/natural-person/modules/investor-profile/schema/natural-investor-profile.schema";
import { LinkageDataSchema } from "modules/customer-registration/registration-card/natural-person/modules/linkage-data/schema/linkage-data.schema";
import { ProxyDataNaturalSchema } from "modules/customer-registration/registration-card/natural-person/modules/proxy-data-natural/schema/proxy-data-natura.schema";
import { StatementSourceFundsSchema } from "modules/customer-registration/registration-card/natural-person/modules/statement-source-funds/schema/statement-source-funds.schema";
import { TermsAndConditionsSchema } from "modules/customer-registration/registration-card/person-type/schema/termsAndConditions.schema";
import { TypeCorilLinkageAccountSchema } from "modules/customer-registration/registration-card/person-type/schema/typeCorilLinkageAccount.schema";
import { TypeProductSchema } from "modules/customer-registration/registration-card/product-type/schema/typeProduct.schema";

export interface IFirstStepsNaturalPerson {
  generalStep: number;
  generalCompleted: boolean;
  stepPersonalData: {
    percentage: string;
    stepNumber: number;
    completed: boolean;
    fullName: string;
    personalData: PersonalDataSchema;
    corpCode: string;
  };
  stepAditionalData: {
    stepNumber: number;
    completed: boolean;
    additionalData: FormAdditionalDataSchema;
  };
  stepLinkageData: {
    stepNumber: number;
    completed: boolean;
    linkageData: LinkageDataSchema;
    proxyData: ProxyDataNaturalSchema;
  };
  stepEmploymentData: {
    stepNumber: number;
    completed: boolean;
    employmentData: EmploymentDataSchema;
  };
}

export interface INaturalDataFormat extends IFirstStepsNaturalPerson {
  company: string;
  typeProductSchema: TypeProductSchema;
  customerCode: string;
  numberPooled: number;
  pooledCustomers: null | IFirstStepsNaturalPerson[];
  isPooled: boolean;
  typeAccountData: {
    typeAccount: string;
    typeOption: string;
  };
  corilLinkage: TypeCorilLinkageAccountSchema;
  stepBankData: {
    stepNumber: number;
    completed: boolean;
    bankData: BankDataSchema[];
  };
  stepInvestorProfile: {
    stepNumber: number;
    completed: boolean;
    investorProfileData: NaturalInvestorProfileSchema;
  };
  stepSourceOfFunds: {
    stepNumber: number;
    completed: boolean;
    sourceOfFundsData: StatementSourceFundsSchema;
  };
}
