import type { BusinessProfileTabId } from "../../../../interfaces/BusinessProfile";

export interface BusinessProfileTabsProps {
  activeTab: BusinessProfileTabId;
  onTabChange: (tabId: BusinessProfileTabId) => void;
  abbreviation: string;
}
