import { ProductTabConfig } from "modules/corporate-website/modules/products/constants";

export interface ProductsSectionHeaderProps {
  tabConfigs: ProductTabConfig[];
  activeTabId: string;
  onTabChange: (id: string) => void;
}
