import type {
  BusinessProfileTabId,
  BusinessProfileGeneralInfo,
  BusinessProfileAboutSection,
  BusinessProfileTeamSection,
  BusinessProfileTransparencySection,
  BusinessProfileAnnouncementSection,
} from "../../../interfaces/BusinessProfile";

export interface CorfidProfileProps {
  activeTab: BusinessProfileTabId;
  abbreviation: string;
  companyId: number;
  generalInfo: BusinessProfileGeneralInfo | null;
  onGeneralInfoChange: (patch: Partial<BusinessProfileGeneralInfo>) => void;
  aboutSection: BusinessProfileAboutSection | null;
  onAboutSectionChange: (patch: Partial<BusinessProfileAboutSection>) => void;
  teamSection: BusinessProfileTeamSection | null;
  onTeamSectionChange: (patch: Partial<BusinessProfileTeamSection>) => void;
  transparencySection: BusinessProfileTransparencySection | null;
  onTransparencySectionChange: (
    patch: Partial<BusinessProfileTransparencySection>,
    meta?: { isAutoSave?: boolean }
  ) => void;
  announcementSection: BusinessProfileAnnouncementSection | null;
  onAnnouncementSectionChange: (
    patch: Partial<BusinessProfileAnnouncementSection>,
  ) => void;
  onSaveChanges: () => void;
}
