"use client";

import { Box } from "@mui/material";
import { SabProfile } from "../components/SabProfile";
import { BusinessProfileHeader, BusinessNotFound, ProfileContentLayout } from "../../shared";
import { CORPORATE_WEBSITE_CONTAINER_STYLES } from "modules/corporate-website/constants";
import { useSabProfile } from "../hooks/useSabProfile";
import type { BusinessProfileTabId } from "../../../interfaces/BusinessProfile";

interface SabProfileContainerProps {
  abbreviation: string;
  tabId: BusinessProfileTabId;
}

export const SabProfileContainer = ({ abbreviation, tabId }: SabProfileContainerProps) => {
  const result = useSabProfile({ abbreviation, tabId });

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
          <SabProfile {...result.profileProps} />
        </ProfileContentLayout>
      </Box>
    </Box>
  );
};