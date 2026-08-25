import type { BusinessProfileTransparencySection } from "../../../../interfaces/BusinessProfile";

export interface TransparencySectionProps {
  data: BusinessProfileTransparencySection | null;
  onChange: (
    patch: Partial<BusinessProfileTransparencySection>,
    meta?: { isAutoSave?: boolean }
  ) => void;
  companyId?: number;
  showPeriodicFiles?: boolean;
}
