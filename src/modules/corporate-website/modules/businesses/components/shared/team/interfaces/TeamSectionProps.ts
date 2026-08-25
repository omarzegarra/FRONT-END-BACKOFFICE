import type { BusinessProfileTeamSection } from "../../../../interfaces/BusinessProfile";

export interface TeamSectionProps {
  data: BusinessProfileTeamSection | null;
  onChange: (patch: Partial<BusinessProfileTeamSection>) => void;
  companyId?: number;
}
