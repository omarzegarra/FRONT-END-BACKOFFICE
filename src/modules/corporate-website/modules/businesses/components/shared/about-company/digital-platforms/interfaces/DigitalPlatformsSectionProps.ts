import type { BusinessProfileAboutSection } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";

export interface DigitalPlatformsSectionProps {
  abbreviation: string;
  companyId?: number;
  data: BusinessProfileAboutSection | null;
  onChange: (patch: Partial<BusinessProfileAboutSection>) => void;
  getAdminPath?: (companyId: number, abbreviation: string, index: number) => string;
  placeholders?: [string, string];
  configKey?: string;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
