export const NEWS_DEFAULT_PAGE_SIZE = 5;

export const NEWS_COMPANY_FILTER_ALL = "all";

export const NEWS_COMPANIES = ["SAB", "SAF", "ST", "CORFID"] as const;

export type NewsCompany = (typeof NEWS_COMPANIES)[number];

export const NEWS_COMPANY_ID: Record<NewsCompany, number> = {
  SAB: 1,
  SAF: 2,
  ST: 3,
  CORFID: 4,
};

export const NEWS_ID_TO_COMPANY: Record<number, string> = Object.entries(
  NEWS_COMPANY_ID,
).reduce(
  (acc, [key, value]) => ({ ...acc, [value]: key }),
  {} as Record<number, string>,
);

export const NEWS_COMPANY_TO_BACKEND: Record<string, string> = {
  SAB: "Coril SAB",
  SAF: "Coril SAF",
  ST: "Coril ST",
  CORFID: "Coril CORFID",
};

export const NEWS_BACKEND_TO_COMPANY: Record<string, string> = Object.entries(
  NEWS_COMPANY_TO_BACKEND,
).reduce(
  (acc, [key, value]) => ({ ...acc, [value]: key }),
  {} as Record<string, string>,
);

export const NEWS_PAGE_SIZE_OPTIONS = [5, 10, 20] as const;

export const NEWS_CATEGORIES = [
  "Novedades",
  "Comunicados",
  "Eventos",
  "Sostenibilidad",
  "Innovación",
  "Responsabilidad social",
  "Alianzas",
] as const;

export const NEWS_LABELS = [...NEWS_CATEGORIES] as const;
