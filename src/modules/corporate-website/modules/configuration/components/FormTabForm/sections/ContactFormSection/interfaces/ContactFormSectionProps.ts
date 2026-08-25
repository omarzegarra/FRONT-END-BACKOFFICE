import type { Control, FieldValues } from "react-hook-form";

export interface ContactFormSectionNameConfig {
  visible: string;
  company: string;
  title: string;
  phone: string;
  whatsapp: string;
  address: string;
  buttonText: string;
  confirmTitle: string;
  confirmText: string;
  emails: string;
}

export interface ContactFormSectionProps {
  control: Control<FieldValues>;
  nameConfig: ContactFormSectionNameConfig;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
  onVisibilityChange?: () => void;
}

