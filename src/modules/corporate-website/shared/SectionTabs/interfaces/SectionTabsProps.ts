export interface SectionTabItem {
  id: string;
  label: string;
}

export interface SectionTabsProps {
  tabs: SectionTabItem[];
  activeTabId: string;
  onTabChange: (id: string) => void;
  noHorizontalPadding?: boolean;
}
