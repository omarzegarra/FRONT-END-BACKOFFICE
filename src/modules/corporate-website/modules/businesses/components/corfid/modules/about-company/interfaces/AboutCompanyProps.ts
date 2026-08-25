import type { BusinessProfileAboutSection } from "../../../../../interfaces/BusinessProfile";

export interface CorfidAboutCompanyProps {
  companyId?: number;
  data: BusinessProfileAboutSection | null;
  onChange: (patch: Partial<BusinessProfileAboutSection>) => void;
}
