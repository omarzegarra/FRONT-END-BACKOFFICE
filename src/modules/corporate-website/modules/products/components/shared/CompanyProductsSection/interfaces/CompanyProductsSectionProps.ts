import { CompanyProduct } from "modules/corporate-website/modules/products/interfaces/Products";

export interface CompanyProductsSectionProps {
  companySlug: string;
  companyLabel: string;
  products: CompanyProduct[];
  onBulkUpload?: () => void;
  onDocumentBulkUpload?: () => void;
  onCreateProduct?: () => void;
  onEditProduct?: (product: CompanyProduct) => void;
  onDeleteProduct?: (product: CompanyProduct) => void;
  onSearch?: (filters: any) => void;
  currentPage: number;
  totalPages: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  filters: { fondo: string; tipo: string };
  onFilterChange: (filters: any) => void;
  isLoading?: boolean;
}
