import type {
  BusinessProfileTransparencySection,
  TransparencyCategory,
  TransparencyDocumentItem,
} from "../../../../interfaces/BusinessProfile";

export interface TransparencySectionViewProps {
  data: BusinessProfileTransparencySection | null;
  isCategoryExpanded: (index: number) => boolean;
  toggleCategory: (index: number) => void;
  updateCategory: (
    catIndex: number,
    patch: Partial<TransparencyCategory>,
  ) => void;
  updateItem: (
    catIndex: number,
    itemIndex: number,
    patch: Partial<TransparencyDocumentItem>,
  ) => void;
  addItem: (catIndex: number) => void;
  removeItem: (catIndex: number, itemIndex: number) => void;
  removeCategory: (catIndex: number) => void;
  moveItem: (catIndex: number, itemIndex: number, delta: number) => void;
  addCategoryModalOpen: boolean;
  onOpenAddCategory: () => void;
  onCloseAddCategory: () => void;
  onConfirmAddCategory: (categoryName: string) => void;
  onPdfUpload?: (file: File) => Promise<string | null>;
  onPdfDelete?: (fileUrlOrName: string) => Promise<void>;
  isRemoveModalOpen: boolean;
  removingPending: boolean;
  removePendingKind: "document" | "category" | null;
  onCancelRemovePending: () => void;
  onConfirmRemovePending: () => void;
  categoryPage: number;
  totalCategoryPages: number;
  onCategoryPageChange: (page: number) => void;
  companyId?: number;
  showPeriodicFiles?: boolean;
}
