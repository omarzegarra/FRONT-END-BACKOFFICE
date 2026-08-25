"use client";

import { Box } from "@mui/material";
import type { SabProfileProps } from "../../interfaces";
import {
  GeneralInformationContainer,
} from "../../../shared";
import { AboutCompanyContainer } from "../../modules/about-company/container/AboutCompanyContainer";
import {
  TeamSectionContainer,
  TransparencySectionContainer,
  AnnouncementsSectionContainer,
} from "../../../shared";

export const SabProfile = ({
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
}: SabProfileProps) => (
  <Box>
    {activeTab === "general" && (
      <GeneralInformationContainer
        companyId={companyId}
        data={generalInfo}
        onChange={onGeneralInfoChange}
      />
    )}
    {activeTab === "about" && (
      <AboutCompanyContainer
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