"use client";

import { DigitalPlatformsSection } from "../components/DigitalPlatformsSection";
import type { DigitalPlatformsSectionProps } from "../interfaces/DigitalPlatformsSectionProps";
import { useFileUpload } from "modules/corporate-website/shared/hooks";

export type DigitalPlatformsSectionContainerProps = DigitalPlatformsSectionProps;

export const DigitalPlatformsSectionContainer = (
  props: DigitalPlatformsSectionContainerProps
) => {
  const { configKey } = props;
  const prefix =
    props.companyId != null
      ? `company-about-digital-platforms-${props.companyId}${configKey ? `-${configKey}` : ""}`
      : `company-about-digital-platforms-${props.abbreviation || "default"}${configKey ? `-${configKey}` : ""}`;

  const { onUpload, onDelete } = useFileUpload({
    prefix,
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  return (
    <DigitalPlatformsSection
      {...props}
      onUpload={props.onUpload ?? onUpload}
      onDelete={props.onDelete ?? onDelete}
    />
  );
};
