import type { Control, FieldValues } from "react-hook-form";

export interface CorporateDataSectionNameConfig {
  visible: string;
  headerLogo: string;
  footerLogo: string;
  favicon: string;
}

export interface CorporateDataSectionProps {
  control: Control<FieldValues>;
  nameConfig: CorporateDataSectionNameConfig;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
  onVisibilityChange?: () => void;
}
