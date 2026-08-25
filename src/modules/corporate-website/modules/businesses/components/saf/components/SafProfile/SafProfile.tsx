"use client";

import { Box } from "@mui/material";
import type { SafProfileProps } from "../../interfaces/SafProfileProps";
import { GeneralInformationContainer } from "../../modules/general-information/container/GeneralInformationContainer";
import { SafAboutCompanyContainer } from "../../modules/about-company/container/AboutCompanyContainer";
import {
  TeamSectionContainer,
  TransparencySectionContainer,
  AnnouncementsSectionContainer,
} from "../../../shared";

export const SafProfile = ({
  activeTab,
  abbreviation,
  companyId,
  generalInfo,
  onGeneralInfoChange,
  aboutSection,
  onAboutSectionChange,
  teamSection,
  onTeamSectionChange,
  transparencySection,
  onTransparencySectionChange,
  announcementSection,
  onAnnouncementSectionChange,
}: SafProfileProps) => (
  <Box>
    {activeTab === "general" && (
      <GeneralInformationContainer
        companyId={companyId}
        data={generalInfo}
        onChange={onGeneralInfoChange}
      />
    )}
    {activeTab === "about" && (
      <SafAboutCompanyContainer
        abbreviation={abbreviation}
        companyId={companyId}
        data={aboutSection}
        onChange={onAboutSectionChange}
      />
    )}
    {activeTab === "team" && (
      <TeamSectionContainer
        data={teamSection}
        onChange={onTeamSectionChange}
        companyId={companyId}
      />
    )}
    {activeTab === "transparency" && (
      <TransparencySectionContainer
        data={transparencySection}
        onChange={onTransparencySectionChange}
        companyId={companyId}
        showPeriodicFiles
      />
    )}
    {activeTab === "announcement" && (
      <AnnouncementsSectionContainer
        data={announcementSection}
        onChange={onAnnouncementSectionChange}
        companyId={companyId}
      />
    )}
  </Box>
);
