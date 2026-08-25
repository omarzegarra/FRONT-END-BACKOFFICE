import type { BolsappHowItWorksConfig } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";
import type { SabAppConfigPatch } from "../../../interfaces/SabAppsPlatformAdminProps";

export interface HowItWorksSectionProps {
  howItWorksConfig: BolsappHowItWorksConfig;
  onHowItWorksChange: (patch: Partial<BolsappHowItWorksConfig>) => void;
  onVisibilityChangePatch?: (patch: SabAppConfigPatch) => void;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
