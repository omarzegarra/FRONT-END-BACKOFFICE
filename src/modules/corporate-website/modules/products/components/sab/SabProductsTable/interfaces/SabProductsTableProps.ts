import type { CompanyProduct } from "modules/corporate-website/modules/products/interfaces/Products";

export interface SabProductsTableProps {
  products: CompanyProduct[];
  onEdit?: (product: CompanyProduct) => void;
  onDelete?: (product: CompanyProduct) => void;
}
