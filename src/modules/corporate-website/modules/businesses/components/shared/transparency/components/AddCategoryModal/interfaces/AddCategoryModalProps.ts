export interface AddCategoryModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (categoryName: string) => void;
}
