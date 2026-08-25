import type { HomeSchemaType } from "../../../schemas/home.schema";
import type { BackendHomeData } from "../types/home-api.types";

function toUrl(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string" && value.trim() !== "") return value;
  return "";
}

export const mapFormToRequest = (
  data: HomeSchemaType,
): { data: BackendHomeData } => {
  const h = data.home;

  return {
    data: {
      hero: {
        isVisible: h.heroSection.isVisible ?? true,
        title: h.heroSection.title ?? "",
        paragraph: h.heroSection.description ?? "",
        imageUrl: toUrl(h.heroSection.image),
        videoUrl: toUrl(h.heroSection.videoUrl) ?? "",
        showVideo: h.heroSection.showVideo ?? false,
      },
      cookies: {
        cookiesPolicyLabel: h.cookiesSection.cookiePolicy ?? "",
        cookiesPolicyUrl: h.cookiesSection.cookiePolicyUrl ?? "",
        popupTitle: h.cookiesSection.cookiePopupConfig ?? "",
        necessaryCookiesText: h.cookiesSection.requiredCookies ?? "",
        optionalCookiesText: h.cookiesSection.optionalCookies ?? "",
      },
      about: {
        isVisible: h.aboutUsSection.isVisible ?? true,
        prefix: h.aboutUsSection.prefix ?? "",
        title: h.aboutUsSection.title ?? "",
        description: h.aboutUsSection.description ?? "",
        buttonText: h.aboutUsSection.buttonText ?? "",
        buttonUrl: h.aboutUsSection.buttonUrl ?? "",
        imageUrl: toUrl(h.aboutUsSection.image),
        indicators: (h.aboutUsSection.stats ?? []).map((s, i) => ({
          sortOrder: i + 1,
          indicators: (s.indicator ?? "").trim() || String(i + 1),
          value: s.value ?? "",
        })),
      },
      ourCompanies: {
        isVisible: h.ourCompaniesSection.isVisible ?? true,
        title: h.ourCompaniesSection.title ?? "",
        description: h.ourCompaniesSection.description ?? "",
        cards: (h.ourCompaniesSection.companies ?? []).map((c, i) => ({
          sortOrder: i + 1,
          abbreviation: c.abbreviation ?? "",
          companyName: c.name ?? "",
          cardColor: c.color ?? "",
          companyUrl: c.url ?? "",
          imageUrl: toUrl(c.image),
          description: c.description ?? "",
          isVisible: c.isVisible ?? true,
        })),
      },
      contact: {
        isVisible: h.contactSection.isVisible ?? true,
        imageUrl: toUrl(h.contactSection.mainImage),
        buttonText: h.contactSection.buttonText ?? "",
        confirmationImageUrl: toUrl(h.contactSection.confirmationImage),
        confirmationTitle: h.contactSection.confirmationTitle ?? "",
        confirmationMessage: h.contactSection.confirmationDescription ?? "",
      },
      featuredNews: {
        isVisible: h.featuredNewsSection.isVisible ?? true,
        title: h.featuredNewsSection.title ?? "",
        buttonLabel: h.featuredNewsSection.buttonText ?? "",
        buttonUrl: h.featuredNewsSection.buttonUrl ?? "",
        items: (h.featuredNewsSection.news ?? []).map((n, i) => ({
          sortOrder: i + 1,
          showItem: n.isVisible ?? true,
          abbreviation: n.abbreviation ?? "",
          companyName: n.name ?? "",
          cardColor: n.color ?? "",
          companyUrl: n.url ?? "",
          imageUrl: toUrl(n.image),
          description: n.description ?? "",
        })),
      },
    },
  };
};
