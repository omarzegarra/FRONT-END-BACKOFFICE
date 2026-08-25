import type { BusinessProfileGeneralInfo } from "../../../../../../../interfaces/BusinessProfile";

export interface WhatsappSectionProps {
  data: BusinessProfileGeneralInfo;
  onChange: (patch: Partial<BusinessProfileGeneralInfo>) => void;
}
