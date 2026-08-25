import type { BolsappCtaConfig } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";
import type { SabAppConfigPatch } from "../../../interfaces/SabAppsPlatformAdminProps";

export interface CtaSectionProps {
  ctaConfig: BolsappCtaConfig;
  onCtaChange: (patch: Partial<BolsappCtaConfig>) => void;
  onVisibilityChangePatch?: (patch: SabAppConfigPatch) => void;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
