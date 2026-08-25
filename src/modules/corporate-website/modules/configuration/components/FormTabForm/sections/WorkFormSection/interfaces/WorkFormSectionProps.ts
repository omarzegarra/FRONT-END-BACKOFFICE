import type { Control, FieldValues } from "react-hook-form";

export interface WorkFormSectionNameConfig {
  visible: string;
  title: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  image: string;
  email1: string;
  email2: string;
}

export interface WorkFormSectionProps {
  control: Control<FieldValues>;
  nameConfig: WorkFormSectionNameConfig;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
  onVisibilityChange?: () => void;
}
