import { BusinessProfileGeneralInfo } from "modules/corporate-website/modules/businesses/interfaces";

export interface GeneralInformationProps {
  companyId?: number;
  data: BusinessProfileGeneralInfo | null;
  onChange: (patch: Partial<BusinessProfileGeneralInfo>) => void;
}
