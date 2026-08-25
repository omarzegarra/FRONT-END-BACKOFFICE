import type { Control, FieldValues } from "react-hook-form";

export interface SocialSeoSectionNameConfig {
  visible: string;
  allowIndexing: string;
  seoTitle: string;
  seoDescription: string;
}

export interface SocialSeoSectionProps {
  control: Control<FieldValues>;
  nameConfig: SocialSeoSectionNameConfig;
  onVisibilityChange?: () => void;
}
