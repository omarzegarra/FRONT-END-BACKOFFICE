"use client";

import { useQuery } from "@tanstack/react-query";
import { getBusinesses } from "../../../../../services/businesses.service";
import { corporateWebsiteQueryKeys } from "modules/corporate-website/constants/query-keys";
import type { BusinessProfileGeneralInfo } from "../../../../../interfaces/BusinessProfile";
import { useFileUpload } from "modules/corporate-website/shared/hooks";
import { GeneralInformationSection } from "../components/GeneralInformationSection";

export interface GeneralInformationContainerProps {
  companyId?: number;
  data: BusinessProfileGeneralInfo | null;
  onChange: (patch: Partial<BusinessProfileGeneralInfo>) => void;
}

export const GeneralInformationContainer = ({
  companyId,
  data,
  onChange,
}: GeneralInformationContainerProps) => {
  const { data: businesses = [] } = useQuery({
    queryKey: corporateWebsiteQueryKeys.businesses,
    queryFn: getBusinesses,
  });

  const { onUpload: onLogoUpload, onDelete: onLogoDelete } = useFileUpload({
    prefix: companyId ? `company-saf-${companyId}-logo` : "company-saf-logo",
    successMessage: "Logo subido correctamente al servidor",
    deleteSuccessMessage: "Logo eliminado correctamente del servidor",
  });

  const { onUpload: onMessageImageUpload, onDelete: onMessageImageDelete } =
    useFileUpload({
      prefix: companyId
        ? `company-saf-${companyId}-message-image`
        : "company-saf-message-image",
      successMessage: "Imagen de mensaje subida correctamente al servidor",
      deleteSuccessMessage:
        "Imagen de mensaje eliminada correctamente del servidor",
    });

  if (!data) return null;

  return (
    <GeneralInformationSection
      businesses={businesses}
      companyId={companyId ?? 0}
      data={data}
      onChange={onChange}
      onLogoUpload={onLogoUpload}
      onLogoDelete={onLogoDelete}
      onMessageImageUpload={onMessageImageUpload}
      onMessageImageDelete={onMessageImageDelete}
    />
  );
};
