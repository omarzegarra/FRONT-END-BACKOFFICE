import type { Control, FieldValues } from "react-hook-form";

export interface ColorsSectionNameConfig {
  primaryColor: string;
  secondaryColor: string;
}

export interface ColorsSectionProps {
  control: Control<FieldValues>;
  nameConfig: ColorsSectionNameConfig;
}
