"use client";

import { Box } from "@mui/material";
import { PortadaSection } from "../components/portada";
import { BenefitsSection } from "../components/benefits";
import { HowItWorksSection } from "../components/how-it-works";
import { CtaSection } from "../components/cta";
import { useSabAppsPlatformConfig } from "../hooks/useSabAppsPlatformConfig";
import type { SabAppsPlatformAdminContainerProps } from "../interfaces/SabAppsPlatformAdminProps";
import { useFileUpload } from "modules/corporate-website/shared/hooks";

export const SabAppsPlatformAdminContainer = ({
  data,
  onChange,
  onVisibilityChange,
  configKey,
  benefitsSectionTitle,
  abbreviation = "",
}: SabAppsPlatformAdminContainerProps) => {
  const {
    config,
    onPatch,
    onVisibilityChangePatch,
    onBenefitsChange,
    onHowItWorksChange,
    onCtaChange,
  } = useSabAppsPlatformConfig(data, onChange, configKey, onVisibilityChange);

  const prefix = `sab-app-admin-${abbreviation || "default"}-${configKey}`;
  const { onUpload, onDelete } = useFileUpload({
    prefix,
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  if (!config) return null;

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 3,
      }}
    >
      <PortadaSection
        cover={config.cover}
        onPatch={onPatch}
        onVisibilityChangePatch={onVisibilityChangePatch}
        onUpload={onUpload}
        onDelete={onDelete}
      />
      <BenefitsSection
        benefitsConfig={config.benefits}
        onBenefitsChange={onBenefitsChange}
        onVisibilityChangePatch={onVisibilityChangePatch}
        sectionTitle={benefitsSectionTitle}
        onUpload={onUpload}
        onDelete={onDelete}
      />
      <HowItWorksSection
        howItWorksConfig={config.howItWorks}
        onHowItWorksChange={onHowItWorksChange}
        onVisibilityChangePatch={onVisibilityChangePatch}
        onUpload={onUpload}
        onDelete={onDelete}
      />
      <CtaSection
        ctaConfig={config.cta}
        onCtaChange={onCtaChange}
        onVisibilityChangePatch={onVisibilityChangePatch}
        onUpload={onUpload}
        onDelete={onDelete}
      />
    </Box>
  );
};
