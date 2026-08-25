import type { BusinessProfileGeneralInfo } from "../../../../../../../interfaces/BusinessProfile";

export interface BecomeClientSectionProps {
  data: BusinessProfileGeneralInfo;
  onChange: (patch: Partial<BusinessProfileGeneralInfo>) => void;
}
