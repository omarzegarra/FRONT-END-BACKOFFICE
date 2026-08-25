import type { BusinessProfileAboutSection } from "../../../../../interfaces/BusinessProfile";

export interface StAboutCompanyProps {
  companyId?: number;
  data: BusinessProfileAboutSection | null;
  onChange: (patch: Partial<BusinessProfileAboutSection>) => void;
}
