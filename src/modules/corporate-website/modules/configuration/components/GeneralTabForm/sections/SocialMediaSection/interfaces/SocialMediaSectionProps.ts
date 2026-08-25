import type { Control, FieldValues } from "react-hook-form";

export interface SocialMediaSectionNameConfig {
  showFacebook: string;
  facebookUrl: string;
  showInstagram: string;
  instagramUrl: string;
  showLinkedin: string;
  linkedinUrl: string;
}

export interface SocialMediaSectionProps {
  control: Control<FieldValues>;
  nameConfig: SocialMediaSectionNameConfig;
}
