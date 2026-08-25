import type { BusinessProfileAboutSection } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";

export interface AboutUsSectionProps {
  data: BusinessProfileAboutSection | null;
  onChange: (patch: Partial<BusinessProfileAboutSection>) => void;
}
