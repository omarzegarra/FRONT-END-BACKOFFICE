"use client";

import { Box } from "@mui/material";
import { StProfile } from "../components/StProfile";
import { BusinessProfileHeader, BusinessNotFound, ProfileContentLayout } from "../../shared";
import { CORPORATE_WEBSITE_CONTAINER_STYLES } from "modules/corporate-website/constants";
import { useStProfile } from "../hooks/useStProfile";
import type { BusinessProfileTabId } from "../../../interfaces/BusinessProfile";

interface StProfileContainerProps {
  abbreviation: string;
  tabId: BusinessProfileTabId;
}

export const StProfileContainer = ({ abbreviation, tabId }: StProfileContainerProps) => {
  const result = useStProfile({ abbreviation, tabId });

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
          <StProfile {...result.profileProps} />
        </ProfileContentLayout>
      </Box>
    </Box>
  );
};
