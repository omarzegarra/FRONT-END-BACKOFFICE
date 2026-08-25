
import { TypeCorilLinkageAccountSchema } from "modules/customer-registration/registration-card/person-type/schema/typeCorilLinkageAccount.schema";
import { GeneralDataJuridical } from "../schemas/general-data-juridical.schema";
import { formatGeneralDataAdapter } from "./format-general-data.adapter";
import { formatCustomerActivityAdapter } from "./format-customer-activity.adapter";
import { formatRegisterInvestorProfileAdapter } from "./format-register-investor-profile.adapter";
import { formatJuridicalContactDataAdapter } from "./format-juridical-contact-data.adapter";

export interface IFullJuridicalData extends GeneralDataJuridical {
  clientCode: string | null;
  company: string;
  userCode: string;
  userName: string;
  customerType: string;
  typeProduct: string;
  typeClientST: string;
  corilLinkage: TypeCorilLinkageAccountSchema;
}

export const formatJuridicalFullAdapter = (data: IFullJuridicalData) => {
  return {
    generalData: formatGeneralDataAdapter(data),
    activityData: formatCustomerActivityAdapter(data),
    investorProfileData: formatRegisterInvestorProfileAdapter(data),
    contactData: formatJuridicalContactDataAdapter(data)
  };
};
