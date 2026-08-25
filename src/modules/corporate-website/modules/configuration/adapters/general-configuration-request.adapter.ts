import type { ConfigurationSectionFormValues } from "../interfaces/ConfigurationForm";

/** form → backend request body (save) */
export const mapGeneralConfigurationFormToRequest = (
  form: ConfigurationSectionFormValues,
) => {
  return {
    general: {
      isVisible: form.corporateDataVisible ?? true,
      headerLogoUrl: form.headerLogo || null,
      footerLogoUrl: form.footerLogo || null,
      faviconUrl: form.favicon || null,
    },
    localization: {
      isVisible: true,
      spanishEnabled: form.availableLanguages?.includes("es") ?? false,
      englishEnabled: form.availableLanguages?.includes("en") ?? false,
      primaryColor: form.primaryColor ?? "",
      secondaryColor: form.secondaryColor ?? "",
    },
    socialLinks: {
      isVisible: true,
      facebook: {
        enabled: form.showFacebook ?? false,
        url: form.facebookUrl || null,
      },
      instagram: {
        enabled: form.showInstagram ?? false,
        url: form.instagramUrl || null,
      },
      linkedin: {
        enabled: form.showLinkedin ?? false,
        url: form.linkedinUrl || null,
      },
    },
    seo: {
      isVisible: form.socialSeoVisible ?? true,
      allowIndexing: form.allowIndexing ?? true,
      title: form.seoTitle ?? "",
      description: form.seoDescription ?? "",
    },
    mapUrl: form.mapUrl || null,
  };
};
