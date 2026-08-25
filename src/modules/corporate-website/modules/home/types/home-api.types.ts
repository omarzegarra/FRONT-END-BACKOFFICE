export interface BackendHomeHero {
  title: string;
  paragraph: string;
  imageUrl: string;
  videoUrl: string;
  showVideo?: boolean;
  isVisible?: boolean;
}

export interface BackendHomeCookies {
  cookiesPolicyLabel: string;
  cookiesPolicyUrl: string;
  popupTitle: string;
  necessaryCookiesText: string;
  optionalCookiesText: string;
  isVisible?: boolean;
}

export interface BackendHomeAboutIndicator {
  sortOrder?: number;
  indicators: string;
  value: string;
}

export interface BackendHomeAbout {
  prefix: string;
  title: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  imageUrl: string;
  indicators: BackendHomeAboutIndicator[];
  isVisible?: boolean;
}

export interface BackendHomeCompanyCard {
  sortOrder: number;
  abbreviation: string;
  companyName: string;
  cardColor: string;
  companyUrl: string;
  imageUrl: string;
  description: string;
  isVisible?: boolean;
}

export interface BackendHomeOurCompanies {
  title: string;
  description: string;
  cards: BackendHomeCompanyCard[];
  isVisible?: boolean;
}

export interface BackendHomeContact {
  imageUrl: string;
  buttonText: string;
  confirmationImageUrl: string;
  confirmationTitle: string;
  confirmationMessage: string;
  isVisible?: boolean;
}

export interface BackendHomeFeaturedNewsItem {
  sortOrder: number;
  showItem: boolean;
  abbreviation: string;
  companyName: string;
  cardColor: string;
  companyUrl: string;
  imageUrl: string;
  description: string;
}

export interface BackendHomeFeaturedNews {
  title: string;
  buttonLabel: string;
  buttonUrl: string;
  items: BackendHomeFeaturedNewsItem[];
  isVisible?: boolean;
}

export interface BackendHomeResponse {
  companyId: number;
  data: BackendHomeData;
  updatedAt?: number;
}

export interface BackendHomeData {
  hero?: BackendHomeHero;
  cookies?: BackendHomeCookies;
  about?: BackendHomeAbout;
  ourCompanies?: BackendHomeOurCompanies;
  contact?: BackendHomeContact;
  featuredNews?: BackendHomeFeaturedNews;
}

export interface ApiHomeResponse {
  status: "SUCCESS" | "FAILED" | boolean;
  message?: string;
  data: BackendHomeResponse;
}
