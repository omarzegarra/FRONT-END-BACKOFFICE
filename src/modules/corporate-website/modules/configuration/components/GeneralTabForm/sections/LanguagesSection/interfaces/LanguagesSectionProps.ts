import type { Control, FieldValues } from "react-hook-form";

export interface LanguagesSectionNameConfig {
  availableLanguages: string;
}

export interface LanguagesSectionProps {
  control: Control<FieldValues>;
  nameConfig: LanguagesSectionNameConfig;
}
