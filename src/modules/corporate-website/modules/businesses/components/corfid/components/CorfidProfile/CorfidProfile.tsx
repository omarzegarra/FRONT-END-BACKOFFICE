"use client";

import { Box } from "@mui/material";
import type { CorfidProfileProps } from "../../interfaces";
import { CorfidAboutCompanyContainer } from "../../modules/about-company/container/AboutCompanyContainer";
import { GeneralInformationContainer } from "../../modules/general-information/container/GeneralInformationContainer";
import {
  TeamSectionContainer,
  TransparencySectionContainer,
  AnnouncementsSectionContainer,
} from "../../../shared";

export const CorfidProfile = ({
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
}: CorfidProfileProps) => (
  <Box>
    {activeTab === "general" && (
      <GeneralInformationContainer
        companyId={companyId}
        data={generalInfo}
        onChange={onGeneralInfoChange}
      />
    )}
    {activeTab === "about" && (
      <CorfidAboutCompanyContainer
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
