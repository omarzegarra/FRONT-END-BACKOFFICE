"use client";

import { useQuery } from "@tanstack/react-query";
import { getBusinesses } from "modules/corporate-website/modules/businesses/services/businesses.service";
import { corporateWebsiteQueryKeys } from "modules/corporate-website/constants/query-keys";
import type { BusinessProfileGeneralInfo } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";
import { useFileUpload } from "modules/corporate-website/shared/hooks";
import { GeneralInformationSection } from "../components/GeneralInformationSection";

interface GeneralInformationContainerProps {
  companyId?: number;
  data: BusinessProfileGeneralInfo | null;
  onChange: (patch: Partial<BusinessProfileGeneralInfo>) => void;
  showWhistleblowingChannel?: boolean;
}

export const GeneralInformationContainer = ({
  companyId,
  data,
  onChange,
  showWhistleblowingChannel = false,
}: GeneralInformationContainerProps) => {
  const { data: businesses = [] } = useQuery({
    queryKey: corporateWebsiteQueryKeys.businesses,
    queryFn: getBusinesses,
  });

  const { onUpload, onDelete } = useFileUpload({
    prefix: companyId
      ? `company-general-info-${companyId}-logo`
      : "company-general-info-logo",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  if (!data) return null;

  return (
    <GeneralInformationSection
      businesses={businesses}
      companyId={companyId ?? 0}
      data={data}
      onChange={onChange}
      onUpload={onUpload}
      onDelete={onDelete}
      showWhistleblowingChannel={showWhistleblowingChannel}
    />
  );
};
