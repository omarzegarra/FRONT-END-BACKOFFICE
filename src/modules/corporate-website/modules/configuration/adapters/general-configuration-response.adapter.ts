import type { ConfigurationSectionFormValues } from "../interfaces/ConfigurationForm";
import type { ApiGeneralConfigurationResponse } from "../types/general-configuration-api.types";

/** API response (GET general-site-settings) → form */
export const mapGeneralConfigurationResponseToForm = (
  response: ApiGeneralConfigurationResponse | null,
): ConfigurationSectionFormValues => {
  if (!response?.data) {
    return {
      corporateDataVisible: true,
      headerLogo: null,
      footerLogo: null,
      favicon: null,
      availableLanguages: ["es", "en"],
      primaryColor: "#D71344",
      secondaryColor: "#D71344",
      socialSeoVisible: true,
      showFacebook: true,
      facebookUrl: "",
      showInstagram: true,
      instagramUrl: "",
      showLinkedin: true,
      linkedinUrl: "",
      seoTitle: "",
      seoDescription: "",
      mapUrl: "",
    };
  }

  const d = response.data;
  const languages: string[] = [];
  if (d.localization.spanishEnabled) languages.push("es");
  if (d.localization.englishEnabled) languages.push("en");

  return {
    id: d.id,
    corporateDataVisible: d.general.isVisible ?? true,
    headerLogo: d.general.headerLogoUrl,
    footerLogo: d.general.footerLogoUrl,
    favicon: d.general.faviconUrl,
    availableLanguages: languages,
    primaryColor: d.localization.primaryColor,
    secondaryColor: d.localization.secondaryColor,
    socialSeoVisible: d.seo.isVisible ?? true,
    allowIndexing: d.seo.allowIndexing ?? true,
    showFacebook: d.socialLinks.facebook.enabled,
    facebookUrl: d.socialLinks.facebook.url ?? "",
    showInstagram: d.socialLinks.instagram.enabled,
    instagramUrl: d.socialLinks.instagram.url ?? "",
    showLinkedin: d.socialLinks.linkedin.enabled,
    linkedinUrl: d.socialLinks.linkedin.url ?? "",
    seoTitle: d.seo.title,
    seoDescription: d.seo.description,
    mapUrl: d.mapUrl ?? "",
  };
};
