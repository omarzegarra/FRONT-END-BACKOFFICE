import type { BusinessProfileGeneralInfo } from "../../../../../interfaces/BusinessProfile";
import type { Business } from "../../../../../interfaces/Business";

export interface GeneralInformationSectionProps {
  businesses: Business[];
  companyId: number;
  data: BusinessProfileGeneralInfo;
  onChange: (patch: Partial<BusinessProfileGeneralInfo>) => void;
  onLogoUpload?: (file: File) => Promise<string | null>;
  onLogoDelete?: (fileUrlOrName: string) => Promise<void>;
  onMessageImageUpload?: (file: File) => Promise<string | null>;
  onMessageImageDelete?: (fileUrlOrName: string) => Promise<void>;
}
