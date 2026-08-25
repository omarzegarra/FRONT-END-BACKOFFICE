import type { HomeSchemaType } from "../../../schemas/home.schema";
import { getHomeDefaultValues } from "../utils";
import type { BackendHomeResponse } from "../types/home-api.types";

function toStr(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return String(value);
}

export const mapResponseToForm = (
  backendData: BackendHomeResponse | null,
): HomeSchemaType => {
  if (!backendData?.data) {
    return getHomeDefaultValues();
  }

  const d = backendData.data;

  const rawIndicators = d.about?.indicators ?? [];
  const sorted = [...rawIndicators].sort(
    (a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0),
  );
  const stats = Array.from({ length: 3 }, (_, i) => {
    const ind = sorted[i];
    return ind
      ? {
          indicator: toStr(ind.indicators ?? ""),
          value: toStr(ind.value ?? ""),
        }
      : { indicator: "", value: "" };
  });

  const cards = d.ourCompanies?.cards ?? [];
  const companies = cards.map((c, idx) => ({
    id: `card-${c.sortOrder ?? idx}`,
    isVisible: c.isVisible ?? true,
    abbreviation: toStr(c.abbreviation),
    name: toStr(c.companyName),
    description: toStr(c.description),
    color: toStr(c.cardColor),
    url: toStr(c.companyUrl),
    image: c.imageUrl ?? null,
  }));

  const newsItems = d.featuredNews?.items ?? [];
  const news = newsItems.map((item, idx) => ({
    id: `news-${item.sortOrder ?? idx}`,
    isVisible: item.showItem ?? true,
    abbreviation: toStr(item.abbreviation),
    name: toStr(item.companyName),
    description: toStr(item.description),
    color: toStr(item.cardColor),
    url: toStr(item.companyUrl),
    image: item.imageUrl ?? null,
  }));

  return {
    home: {
      heroSection: {
        title: toStr(d.hero?.title),
        description: toStr(d.hero?.paragraph),
        isVisible: d.hero?.isVisible ?? true,
        showVideo: d.hero?.showVideo === true,
        videoUrl: toStr(d.hero?.videoUrl) || null,
        image: d.hero?.imageUrl ?? null,
      },
      cookiesSection: {
        cookiePolicy: toStr(d.cookies?.cookiesPolicyLabel),
        cookiePolicyUrl: toStr(d.cookies?.cookiesPolicyUrl),
        cookiePopupConfig: toStr(d.cookies?.popupTitle),
        requiredCookies: toStr(d.cookies?.necessaryCookiesText),
        optionalCookies: toStr(d.cookies?.optionalCookiesText),
      },
      aboutUsSection: {
        prefix: toStr(d.about?.prefix),
        title: toStr(d.about?.title),
        description: toStr(d.about?.description),
        isVisible: d.about?.isVisible ?? true,
        buttonText: toStr(d.about?.buttonText),
        buttonUrl: toStr(d.about?.buttonUrl),
        image: d.about?.imageUrl ?? null,
        stats,
      },
      ourCompaniesSection: {
        title: toStr(d.ourCompanies?.title),
        description: toStr(d.ourCompanies?.description),
        isVisible: d.ourCompanies?.isVisible ?? true,
        companies: companies.length
          ? companies
          : getHomeDefaultValues().home.ourCompaniesSection.companies,
      },
      contactSection: {
        isVisible: d.contact?.isVisible ?? true,
        mainImage: d.contact?.imageUrl ?? null,
        buttonText: toStr(d.contact?.buttonText),
        confirmationImage: d.contact?.confirmationImageUrl ?? null,
        confirmationTitle: toStr(d.contact?.confirmationTitle),
        confirmationDescription: toStr(d.contact?.confirmationMessage),
      },
      featuredNewsSection: {
        isVisible: d.featuredNews?.isVisible ?? true,
        title: toStr(d.featuredNews?.title),
        buttonText: toStr(d.featuredNews?.buttonLabel),
        buttonUrl: toStr(d.featuredNews?.buttonUrl),
        news: news.length
          ? news
          : getHomeDefaultValues().home.featuredNewsSection.news,
      },
    },
  };
};
