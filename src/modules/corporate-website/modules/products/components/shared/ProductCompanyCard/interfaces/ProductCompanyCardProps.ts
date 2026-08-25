import { ProductCompanyConfig } from "modules/corporate-website/modules/products/constants";

export interface ProductCompanyCardProps {
  company: ProductCompanyConfig;
  isActive: boolean;
  onClick: () => void;
}
