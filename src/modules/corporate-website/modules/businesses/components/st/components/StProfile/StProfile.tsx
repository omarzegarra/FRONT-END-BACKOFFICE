"use client";

import { Box } from "@mui/material";
import type { StProfileProps } from "../../interfaces";
import { GeneralInformationContainer } from "../../../shared";
import { StAboutCompanyContainer } from "../../modules/about-company/container/AboutCompanyContainer";
import {
  TeamSectionContainer,
  TransparencySectionContainer,
  AnnouncementsSectionContainer,
} from "../../../shared";

export const StProfile = ({
  activeTab,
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
}: StProfileProps) => (
  <Box>
    {activeTab === "general" && (
      <GeneralInformationContainer
        companyId={companyId}
        data={generalInfo}
        onChange={onGeneralInfoChange}
        showWhistleblowingChannel
      />
    )}
    {activeTab === "about" && (
      <StAboutCompanyContainer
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
