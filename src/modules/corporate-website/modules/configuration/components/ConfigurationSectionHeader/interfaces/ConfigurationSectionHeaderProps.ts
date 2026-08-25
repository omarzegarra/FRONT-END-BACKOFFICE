export interface ConfigurationSectionHeaderProps {
  activeTab: string;
  onTabChange: (id: string) => void;
  tabs: { id: string; label: string }[];
  pageTitle: string;
  breadcrumbLastLabel: string;
  onSave: () => void;
  saveLabel?: string;
  saveIcon?: React.ReactNode;
  isLoading?: boolean;
}
