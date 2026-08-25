export interface ApiCompanyAboutCoverPage {
  isVisible?: boolean;
  prefix?: string;
  title?: string;
  imageUrl?: string | null;
}

export interface ApiCompanyAboutIndicator {
  isVisible?: boolean;
  label?: string;
  value?: string;
  sortOrder?: number;
}

export interface ApiCompanyAboutUs {
  isVisible?: boolean;
  prefix?: string;
  title?: string;
  description?: string;
  indicators?: ApiCompanyAboutIndicator[];
}

export interface ApiCompanyAboutDigitalPlatforms {
  isVisible?: boolean;
  title?: string;
  imageUrl?: string | null;
  shortDescription?: string;
  url?: string;
  sortOrder?: number;
  adminCover?: ApiCompanyAboutAdminCover;
  howItWorks?: ApiCompanyAboutHowItWorks;
  cta?: ApiCompanyAboutCta;
  benefits?: ApiCompanyAboutBenefits;
}

export interface ApiCompanyAboutDigitalPlatformsSection {
  isVisible?: boolean;
  items?: ApiCompanyAboutDigitalPlatforms[];
}

export interface ApiCompanyAboutAdminCover {
  isVisible?: boolean;
  title?: string;
  description?: string;
  imageUrl?: string | null;
  imageUrlSecondary?: string | null;
  secondaryTitle?: string | null;
  secondaryDescription?: string | null;
  videoUrl?: string | null;
  buttonAppStore?: boolean;
  imageAppStore?: string | null;
  downloadLinkAppStore?: string;
  buttonAndroid?: boolean;
  imageAndroid?: string | null;
  downloadLinkAndroid?: string;
}

export interface ApiCompanyAboutBenefitDetail {
  isVisible?: boolean;
  title?: string;
  description?: string;
  sortOrder?: number;
}

export interface ApiCompanyAboutBenefitItem {
  icon?: string;
  iconUrl?: string | null;
  imageUrl?: string | null;
  title?: string;
  titleContent?: string;
  descriptionOfContent?: string;
  prefix?: string;
  isVisible?: boolean;
  description?: string;
  benefitDetails?: ApiCompanyAboutBenefitDetail[];
  sortOrder?: number;
}

export interface ApiCompanyAboutBenefits {
  isVisible?: boolean;
  items?: ApiCompanyAboutBenefitItem[];
}

export interface ApiCompanyAboutHowItWorksStep {
  id?: number;
  isVisible?: boolean;
  stepNumber?: number;
  title?: string;
  description?: string;
  imageUrl?: string | null;
}

export interface ApiCompanyAboutHowItWorks {
  isVisible?: boolean;
  title?: string;
  description?: string;
  steps?: ApiCompanyAboutHowItWorksStep[];
  deletedIds?: number[];
}

export interface ApiCompanyAboutCta {
  isVisible?: boolean;
  title?: string;
  description?: string;
  buttonText?: string;
  buttonRegisterURL?: string;
  buttonLoginURL?: string;
  imageUrl?: string | null;
}

export interface ApiCompanyAboutData {
  coverPage?: ApiCompanyAboutCoverPage;
  aboutUs?: ApiCompanyAboutUs;
  digitalPlatforms?: ApiCompanyAboutDigitalPlatformsSection;
}

export interface ApiCompanyAboutResponse {
  status: string;
  message: string;
  data: {
    companyId: number;
    data: ApiCompanyAboutData;
  };
}
