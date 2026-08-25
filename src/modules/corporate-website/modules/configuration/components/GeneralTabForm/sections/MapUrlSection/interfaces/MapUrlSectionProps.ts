import type { Control, FieldValues } from "react-hook-form";

export interface MapUrlSectionNameConfig {
  mapUrl: string;
}

export interface MapUrlSectionProps {
  control: Control<FieldValues>;
  nameConfig: MapUrlSectionNameConfig;
}
