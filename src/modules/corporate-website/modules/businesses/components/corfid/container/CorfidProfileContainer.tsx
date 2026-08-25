"use client";

import { Box } from "@mui/material";
import { CorfidProfile } from "../components/CorfidProfile";
import { BusinessProfileHeader, BusinessNotFound, ProfileContentLayout } from "../../shared";
import { CORPORATE_WEBSITE_CONTAINER_STYLES } from "modules/corporate-website/constants";
import { useCorfidProfile } from "../hooks/useCorfidProfile";
import type { BusinessProfileTabId } from "../../../interfaces/BusinessProfile";

interface CorfidProfileContainerProps {
  abbreviation: string;
  tabId: BusinessProfileTabId;
}

export const CorfidProfileContainer = ({ abbreviation, tabId }: CorfidProfileContainerProps) => {
  const result = useCorfidProfile({ abbreviation, tabId });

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
          <CorfidProfile {...result.profileProps} />
        </ProfileContentLayout>
      </Box>
    </Box>
  );
};
