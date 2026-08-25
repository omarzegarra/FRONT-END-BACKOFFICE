import type { BusinessProfileAboutSection } from "../../../../../interfaces/BusinessProfile";

export interface SafAboutCompanyProps {
  companyId?: number;
  data: BusinessProfileAboutSection | null;
  onChange: (patch: Partial<BusinessProfileAboutSection>) => void;
}
