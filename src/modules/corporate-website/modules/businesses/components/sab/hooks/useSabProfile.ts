"use client";

import { useRouter } from "next/navigation";
import { useBusinessProfile } from "../../../hooks/useBusinessProfile";
import { getTabPath, getTabLabel } from "../../../utils";
import type { BusinessProfileTabId } from "../../../interfaces/BusinessProfile";
import type { BusinessProfileHeaderProps } from "../../shared";
import type { SabProfileProps } from "../interfaces";

interface UseSabProfileParams {
  abbreviation: string;
  tabId: BusinessProfileTabId;
}

export type UseSabProfileResult =
  | {
      notFound: true;
      isLoadingProfile: boolean;
      headerProps: null;
      profileProps: null;
    }
  | {
      notFound: false;
      isLoadingProfile: false;
      headerProps: BusinessProfileHeaderProps;
      profileProps: SabProfileProps;
    };

export function useSabProfile({
  abbreviation,
  tabId,
}: UseSabProfileParams): UseSabProfileResult {
  const router = useRouter();
  const profile = useBusinessProfile(abbreviation, tabId);

  const {
    business,
    isInitialLoading,
    generalInfo,
    updateGeneralInfo,
    aboutSection,
    updateAboutSection,
    teamSection,
    updateTeamSection,
    transparencySection,
    updateTransparencySection,
    announcementSection,
    updateAnnouncementSection,
    handleSaveChanges,
    isLoading,
  } = profile;

  if (!business) {
    return {
      notFound: true,
      isLoadingProfile: isInitialLoading,
      headerProps: null,
      profileProps: null,
    };
  }

  const onTabChange = (newTabId: BusinessProfileTabId) => {
    router.push(getTabPath(business.id, business.abbreviation, newTabId));
  };

  return {
    notFound: false,
    isLoadingProfile: false,
    headerProps: {
      activeTab: tabId,
      onTabChange,
      abbreviation: business.abbreviation,
      pageTitle: getTabLabel(tabId, business.abbreviation),
      onSave: handleSaveChanges,
      isLoading,
    },
    profileProps: {
      activeTab: tabId,
      abbreviation: business.abbreviation,
      companyId: business.id,
      generalInfo,
      onGeneralInfoChange: updateGeneralInfo,
      aboutSection,
      onAboutSectionChange: updateAboutSection,
      teamSection,
      onTeamSectionChange: updateTeamSection,
      transparencySection,
      onTransparencySectionChange: updateTransparencySection,
      announcementSection,
      onAnnouncementSectionChange: updateAnnouncementSection,
      onSaveChanges: handleSaveChanges,
    },
  };
}
