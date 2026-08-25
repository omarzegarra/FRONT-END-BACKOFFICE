import type {
  BusinessProfileAboutSection,
  BolsappCoverConfig,
  BolsappStoreLinkConfig,
  BolsappBenefitsConfig,
  BolsappHowItWorksConfig,
  BolsappCtaConfig,
} from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";

export type SabAppSlug = "bolsapp" | "cambipoint";

export interface SabAppsPlatformAdminViewProps {
  abbreviation: string;
  platformSlug: SabAppSlug;
  pageTitle: string;
}

export interface SabAppsPlatformAdminContainerProps {
  data: BusinessProfileAboutSection | null;
  onChange: (patch: Partial<BusinessProfileAboutSection>) => void;
  onVisibilityChange?: (patch: Partial<BusinessProfileAboutSection>) => void;
  configKey: "bolsappConfig" | "cambipointConfig";
  benefitsSectionTitle?: string;
  abbreviation?: string;
}

export interface SabAppConfigPatch {
  cover?: Partial<BolsappCoverConfig>;
  appStore?: Partial<BolsappStoreLinkConfig>;
  googlePlay?: Partial<BolsappStoreLinkConfig>;
  benefits?: Partial<BolsappBenefitsConfig>;
  howItWorks?: Partial<BolsappHowItWorksConfig>;
  cta?: Partial<BolsappCtaConfig>;
}
