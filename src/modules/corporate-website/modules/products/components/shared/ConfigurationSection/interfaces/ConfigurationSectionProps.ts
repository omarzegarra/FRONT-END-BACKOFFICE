import type { ConfigurationSectionData } from "./ConfigurationSectionData";

export interface ConfigurationSectionProps {
  companySlug: string;
  companyLabel: string;
  onCreateSection: () => void;
  sections: ConfigurationSectionData[];
  onActionSection: (section: ConfigurationSectionData) => void;
  onToggleStatus?: (section: ConfigurationSectionData) => void;
  onDeleteSection?: (section: ConfigurationSectionData) => void;
  isLoading?: boolean;
}
