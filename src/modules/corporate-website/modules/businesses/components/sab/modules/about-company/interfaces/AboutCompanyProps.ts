import type { BusinessProfileAboutSection } from "../../../../../interfaces/BusinessProfile";

export interface AboutCompanyProps {
  abbreviation: string;
  companyId?: number;
  data: BusinessProfileAboutSection | null;
  onChange: (patch: Partial<BusinessProfileAboutSection>) => void;
}
