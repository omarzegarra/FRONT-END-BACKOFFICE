import type { BolsappBenefitsConfig } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";
import type { SabAppConfigPatch } from "../../../interfaces/SabAppsPlatformAdminProps";

export interface BenefitsSectionProps {
  benefitsConfig: BolsappBenefitsConfig;
  onBenefitsChange: (patch: Partial<BolsappBenefitsConfig>) => void;
  onVisibilityChangePatch?: (patch: SabAppConfigPatch) => void;
  sectionTitle?: string;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
