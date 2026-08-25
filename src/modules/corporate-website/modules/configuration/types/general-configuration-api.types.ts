export interface GeneralSettings {
  isVisible?: boolean;
  headerLogoUrl: string | null;
  footerLogoUrl: string | null;
  faviconUrl: string | null;
}

export interface LocalizationSettings {
  isVisible?: boolean;
  spanishEnabled: boolean;
  englishEnabled: boolean;
  primaryColor: string;
  secondaryColor: string;
}

export interface SocialLink {
  enabled: boolean;
  url: string | null;
}

export interface SocialLinksSettings {
  isVisible?: boolean;
  facebook: SocialLink;
  instagram: SocialLink;
  linkedin: SocialLink;
}

export interface SeoSettings {
  isVisible?: boolean;
  allowIndexing: boolean;
  title: string;
  description: string;
}

export interface BackendGeneralConfiguration {
  id: number;
  general: GeneralSettings;
  localization: LocalizationSettings;
  socialLinks: SocialLinksSettings;
  seo: SeoSettings;
  mapUrl?: string | null;
}

/** Respuesta GET general-site-settings */
export interface ApiGeneralConfigurationResponse {
  status: "SUCCESS" | "FAILED" | boolean;
  message?: string;
  data: BackendGeneralConfiguration;
}
