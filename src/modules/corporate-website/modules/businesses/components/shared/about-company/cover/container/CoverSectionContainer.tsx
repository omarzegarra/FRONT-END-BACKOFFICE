"use client";

import type { BusinessProfileAboutSection } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";
import { useFileUpload } from "modules/corporate-website/shared/hooks";
import { CoverSection } from "../components/CoverSection";

interface CoverSectionContainerProps {
  companyId?: number;
  data: BusinessProfileAboutSection | null;
  onChange: (patch: Partial<BusinessProfileAboutSection>) => void;
}

export const CoverSectionContainer = ({ companyId, data, onChange }: CoverSectionContainerProps) => {
  const { onUpload, onDelete } = useFileUpload({
    prefix: companyId ? `company-about-${companyId}` : "company-about",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });
  return (
    <CoverSection
      data={data}
      onChange={onChange}
      onUpload={onUpload}
      onDelete={onDelete}
    />
  );
};
