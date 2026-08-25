import type { BusinessProfileTabsProps } from "../../BusinessProfileTabs/interfaces/BusinessProfileTabsProps";

export interface BusinessProfileHeaderProps extends BusinessProfileTabsProps {
  pageTitle: string;
  onSave?: () => void;
  isLoading?: boolean;
}
