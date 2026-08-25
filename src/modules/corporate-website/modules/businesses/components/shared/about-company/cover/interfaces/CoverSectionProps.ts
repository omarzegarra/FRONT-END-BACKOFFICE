import type { BusinessProfileAboutSection } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";

export interface CoverSectionProps {
  data: BusinessProfileAboutSection | null;
  onChange: (patch: Partial<BusinessProfileAboutSection>) => void;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
