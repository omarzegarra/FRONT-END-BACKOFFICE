"use client";

import { Box } from "@mui/material";
import { FormProvider } from "react-hook-form";
import { CorporateDataSectionContainer } from "./sections/CorporateDataSection";
import { LanguagesSectionContainer } from "./sections/LanguagesSection";
import { ColorsSectionContainer } from "./sections/ColorsSection";
import { SocialMediaSectionContainer } from "./sections/SocialMediaSection";
import { SocialSeoSectionContainer } from "./sections/SocialSeoSection";
import { MapUrlSectionContainer } from "./sections/MapUrlSection";
import type { ConfigurationSectionFormValues } from "../../interfaces/ConfigurationForm";
import type { UseFormReturn } from "react-hook-form";

const CORPORATE_DATA_NAME_CONFIG = {
  visible: "corporateDataVisible",
  headerLogo: "headerLogo",
  footerLogo: "footerLogo",
  favicon: "favicon",
} as const;

const LANGUAGES_NAME_CONFIG = {
  availableLanguages: "availableLanguages",
} as const;

const COLORS_NAME_CONFIG = {
  primaryColor: "primaryColor",
  secondaryColor: "secondaryColor",
} as const;

const SOCIAL_MEDIA_NAME_CONFIG = {
  showFacebook: "showFacebook",
  facebookUrl: "facebookUrl",
  showInstagram: "showInstagram",
  instagramUrl: "instagramUrl",
  showLinkedin: "showLinkedin",
  linkedinUrl: "linkedinUrl",
} as const;

const SEO_NAME_CONFIG = {
  visible: "socialSeoVisible",
  allowIndexing: "allowIndexing",
  seoTitle: "seoTitle",
  seoDescription: "seoDescription",
} as const;

const MAP_URL_NAME_CONFIG = {
  mapUrl: "mapUrl",
} as const;

interface GeneralTabFormProps {
  methods: UseFormReturn<ConfigurationSectionFormValues>;
  onQuickSave?: () => void;
}

export function GeneralTabForm({ methods, onQuickSave }: GeneralTabFormProps) {
  return (
    <FormProvider {...methods}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <CorporateDataSectionContainer
          control={methods.control}
          nameConfig={CORPORATE_DATA_NAME_CONFIG}
          onVisibilityChange={onQuickSave}
        />
        <LanguagesSectionContainer
          control={methods.control}
          nameConfig={LANGUAGES_NAME_CONFIG}
        />
        <ColorsSectionContainer
          control={methods.control}
          nameConfig={COLORS_NAME_CONFIG}
        />
        <SocialMediaSectionContainer
          control={methods.control}
          nameConfig={SOCIAL_MEDIA_NAME_CONFIG}
        />
        <SocialSeoSectionContainer
          control={methods.control}
          nameConfig={SEO_NAME_CONFIG}
          onVisibilityChange={onQuickSave}
        />
        <MapUrlSectionContainer
          control={methods.control}
          nameConfig={MAP_URL_NAME_CONFIG}
        />
      </Box>
    </FormProvider>
  );
}
