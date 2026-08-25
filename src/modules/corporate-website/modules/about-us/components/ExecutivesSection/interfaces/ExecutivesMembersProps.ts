export interface ExecutivesMembersProps {
  control: any;
  name: string;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
  onPdfUpload?: (file: File) => Promise<string | null>;
  onPdfDelete?: (fileUrlOrName: string) => Promise<void>;
}
