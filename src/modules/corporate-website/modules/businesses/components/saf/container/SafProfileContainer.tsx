"use client";

import { Box } from "@mui/material";
import { SafProfile } from "../components/SafProfile";
import { BusinessProfileHeader, BusinessNotFound, ProfileContentLayout } from "../../shared";
import { CORPORATE_WEBSITE_CONTAINER_STYLES } from "modules/corporate-website/constants";
import { useSafProfile } from "../hooks/useSafProfile";
import type { BusinessProfileTabId } from "../../../interfaces/BusinessProfile";

interface SafProfileContainerProps {
  abbreviation: string;
  tabId: BusinessProfileTabId;
}

export const SafProfileContainer = ({
  abbreviation,
  tabId,
}: SafProfileContainerProps) => {
  const result = useSafProfile({ abbreviation, tabId });

  if (result.notFound) {
    if (result.isLoadingProfile) return null;
    return <BusinessNotFound />;
  }

  return (
    <Box className="flex flex-col h-full">
      <BusinessProfileHeader {...result.headerProps} />
      <Box
        className="pb-6 flex-1 overflow-auto"
        sx={CORPORATE_WEBSITE_CONTAINER_STYLES.contentArea}
      >
        <ProfileContentLayout tabId={tabId}>
          <SafProfile {...result.profileProps} />
        </ProfileContentLayout>
      </Box>
    </Box>
  );
};
