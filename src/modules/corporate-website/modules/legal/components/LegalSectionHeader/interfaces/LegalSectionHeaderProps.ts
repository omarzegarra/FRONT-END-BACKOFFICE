export interface LegalSectionHeaderProps {
  activeTab: string;
  onTabChange: (id: string) => void;
  tabs: { id: string; label: string }[];
  pageTitle: string;
  breadcrumbLastLabel: string;
  onSave: () => void;
  isLoading?: boolean;
}
