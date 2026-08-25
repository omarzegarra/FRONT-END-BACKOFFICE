import {
  ProductCompanyConfig,
  ProductCompanyId,
} from "modules/corporate-website/modules/products/constants";

export interface ProductsCardsSectionProps {
  companies: ProductCompanyConfig[];
  selectedCompanyId: ProductCompanyId;
  onSelectCompany: (id: ProductCompanyId) => void;
}
