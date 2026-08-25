import type { BolsappCoverConfig } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";
import type { SabAppConfigPatch } from "../../../interfaces/SabAppsPlatformAdminProps";

export interface PortadaSectionProps {
  cover: BolsappCoverConfig;
  onPatch: (patch: SabAppConfigPatch) => void;
  onVisibilityChangePatch?: (patch: SabAppConfigPatch) => void;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}
