import type { Control, FieldValues } from "react-hook-form";

export interface CorilFormSectionNameConfig {
  visible: string;
  logoVisible: string;
  logoUrl: string;
}

export interface CorilFormSectionProps {
  control: Control<FieldValues>;
  nameConfig: CorilFormSectionNameConfig;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
  onVisibilityChange?: () => void;
}
