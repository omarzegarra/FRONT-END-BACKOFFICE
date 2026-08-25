import { Business } from "modules/corporate-website/modules/businesses/interfaces";
import type { BusinessProfileGeneralInfo } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";

export interface GeneralInformationSectionProps {
  businesses: Business[];
  companyId: number;
  data: BusinessProfileGeneralInfo;
  onChange: (patch: Partial<BusinessProfileGeneralInfo>) => void;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
  showWhistleblowingChannel?: boolean;
}
