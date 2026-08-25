import type { BolsappConfig } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";
import type { SabAppConfigPatch } from "../interfaces/SabAppsPlatformAdminProps";

export function updatePlatformConfig(
  current: BolsappConfig,
  patch: SabAppConfigPatch
): BolsappConfig {
  return {
    cover: { ...current.cover, ...patch.cover },
    appStore: { ...current.appStore, ...patch.appStore },
    googlePlay: { ...current.googlePlay, ...patch.googlePlay },
    benefits: {
      ...current.benefits,
      ...(patch.benefits ?? {}),
    },
    howItWorks: {
      ...current.howItWorks,
      ...(patch.howItWorks ?? {}),
    },
    cta: {
      ...current.cta,
      ...(patch.cta ?? {}),
    },
  };
}
