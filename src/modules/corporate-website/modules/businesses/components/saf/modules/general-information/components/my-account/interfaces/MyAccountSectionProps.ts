import type { BusinessProfileGeneralInfo } from "../../../../../../../interfaces/BusinessProfile";

export interface MyAccountSectionProps {
  data: BusinessProfileGeneralInfo;
  onChange: (patch: Partial<BusinessProfileGeneralInfo>) => void;
}
