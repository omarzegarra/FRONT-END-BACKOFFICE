export interface FileWithProgress {
  id: string;
  file: File;
  progress: number;
}

export interface BulkUploadModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (count: number, hasErrors?: boolean) => void;
  title?: string;
  description?: string;
  variant?: "products" | "documents";
  companySlug?: string;
}

export interface BulkUploadSuccessModalProps {
  open: boolean;
  onClose: () => void;
  count: number;
  onDocumentBulkUpload?: () => void;
  variant?: "products" | "documents";
}
