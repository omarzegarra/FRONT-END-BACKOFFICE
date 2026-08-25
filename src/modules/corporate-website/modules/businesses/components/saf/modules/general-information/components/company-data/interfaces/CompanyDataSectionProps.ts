import type { BusinessProfileGeneralInfo } from "../../../../../../../interfaces/BusinessProfile";
import type { Business } from "../../../../../../../interfaces/Business";

export interface CompanyDataSectionProps {
  businesses: Business[];
  companyId: number;
  data: BusinessProfileGeneralInfo;
  onChange: (patch: Partial<BusinessProfileGeneralInfo>) => void;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
