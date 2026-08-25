import { useCallback, useRef, useEffect } from "react";
import type {
  BusinessProfileAboutSection,
  BolsappConfig,
  BolsappBenefitsConfig,
  BolsappHowItWorksConfig,
  BolsappCtaConfig,
} from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";
import type { SabAppConfigPatch } from "../interfaces/SabAppsPlatformAdminProps";
import { updatePlatformConfig } from "../utils/updatePlatformConfig";

export function useSabAppsPlatformConfig(
  data: BusinessProfileAboutSection | null,
  onChange: (patch: Partial<BusinessProfileAboutSection>) => void,
  configKey: "bolsappConfig" | "cambipointConfig",
  onVisibilityChange?: (patch: Partial<BusinessProfileAboutSection>) => void,
) {
  const config = data?.[configKey] ?? null;
  const latestConfigRef = useRef<BolsappConfig | null>(config);

  useEffect(() => {
    latestConfigRef.current = config;
  }, [config]);

  const onPatch = useCallback(
    (patch: SabAppConfigPatch) => {
      const base = latestConfigRef.current ?? config;
      if (!base) return;
      const nextConfig = updatePlatformConfig(base, patch);
      latestConfigRef.current = nextConfig;
      onChange({
        [configKey]: nextConfig,
      });
    },
    [config, onChange, configKey],
  );

  const onVisibilityChangePatch = useCallback(
    (patch: SabAppConfigPatch) => {
      const base = latestConfigRef.current ?? config;
      if (!base) return;
      const nextConfig = updatePlatformConfig(base, patch);
      latestConfigRef.current = nextConfig;
      const fullPatch = { [configKey]: nextConfig };
      onChange(fullPatch);
      onVisibilityChange?.(fullPatch);
    },
    [config, onChange, configKey, onVisibilityChange],
  );

  const onBenefitsChange = useCallback(
    (patch: Partial<BolsappBenefitsConfig>) => onPatch({ benefits: patch }),
    [onPatch],
  );

  const onHowItWorksChange = useCallback(
    (patch: Partial<BolsappHowItWorksConfig>) => onPatch({ howItWorks: patch }),
    [onPatch],
  );

  const onCtaChange = useCallback(
    (patch: Partial<BolsappCtaConfig>) => onPatch({ cta: patch }),
    [onPatch],
  );

  return {
    config,
    onPatch,
    onVisibilityChangePatch,
    onBenefitsChange,
    onHowItWorksChange,
    onCtaChange,
  };
}
