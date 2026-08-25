export interface BusinessProfileGeneralInfo {
  companyName: string;
  abbreviation: string;
  sortOrder: number;
  primaryColor: string;
  clientRegistrationButtonActive: boolean;
  clientRegistrationButtonLink: string;
  myAccountButtonActive: boolean;
  myAccountButtonLink: string;
  whistleblowingChannelButtonActive?: boolean;
  whistleblowingChannelButtonLink?: string;
  colorLogoUrl: string | null;
  messageImageUrl?: string | null;
  clientRegistrationPersonaButtonActive?: boolean;
  clientRegistrationPersonaButtonLink?: string;
  clientRegistrationCompanyButtonActive?: boolean;
  clientRegistrationCompanyButtonLink?: string;
  whatsappActive?: boolean;
  whatsappNumber?: string;
}

export interface AboutIndicatorItem {
  indicator: string;
  value: string;
}

export interface DigitalPlatformItem {
  isVisible?: boolean;
  title: string;
  imageUrl: string | null;
  shortDescription: string;
  url?: string;
}

export interface BolsappCoverConfig {
  visible: boolean;
  imageUrl: string | null;
  logoImageUrl: string | null;
  description: string;
}

export interface BolsappStoreLinkConfig {
  active: boolean;
  imageUrl: string | null;
  downloadLink: string;
}

export interface BolsappBenefitItem {
  show: boolean;
  iconUrl: string | null;
  title: string;
  description: string;
}

export interface BolsappBenefitsConfig {
  visible: boolean;
  benefits: BolsappBenefitItem[];
}

export interface BolsappHowItWorksStep {
  id?: number;
  stepNumber: number;
  title: string;
  description: string;
  imageUrl: string | null;
  visible?: boolean;
}

export interface BolsappHowItWorksConfig {
  visible: boolean;
  title: string;
  description: string;
  steps: BolsappHowItWorksStep[];
  deletedIds?: number[];
}

export interface BolsappCtaConfig {
  visible: boolean;
  title: string;
  description: string;
  buttonText: string;
  imageUrl: string | null;
  registrationUrl: string;
  loginUrl: string;
}

export interface BolsappConfig {
  cover: BolsappCoverConfig;
  appStore: BolsappStoreLinkConfig;
  googlePlay: BolsappStoreLinkConfig;
  benefits: BolsappBenefitsConfig;
  howItWorks: BolsappHowItWorksConfig;
  cta: BolsappCtaConfig;
}

export interface SafPlatformPortada {
  visible: boolean;
  title: string;
  description: string;
  imageUrl: string | null;
  secondaryTitle: string;
  secondaryDescription: string;
  videoUrl?: string | null;
}

export interface SafPlatformBenefitItem {
  contentTitle: string;
  contentDescription: string;
}

export interface SafPlatformBeneficiosConfig {
  visible: boolean;
  prefix: string;
  title: string;
  imageUrl: string | null;
  items: SafPlatformBenefitItem[];
}

export interface SafPlatformDetailConfig {
  portada: SafPlatformPortada;
  beneficios: SafPlatformBeneficiosConfig;
}

export interface BusinessProfileAboutSection {
  portadaVisible: boolean;
  prefix: string;
  title: string;
  imageUrl: string | null;
  nosotrosVisible: boolean;
  nosotrosPrefix: string;
  nosotrosTitle: string;
  nosotrosDescription: string;
  nosotrosIndicators: AboutIndicatorItem[];
  plataformasDigitalesVisible: boolean;
  plataformasDigitales: DigitalPlatformItem[];
  bolsappConfig: BolsappConfig;
  cambipointConfig: BolsappConfig;
  fondosInversionConfig?: SafPlatformDetailConfig;
  fondosMutuosConfig?: SafPlatformDetailConfig;
}

export interface TeamMember {
  isVisible: boolean;
  name: string;
  position: string;
  photo: string | null;
  pdfFileName: string;
}

export interface BusinessProfileTeamSection {
  teamVisible: boolean;
  title: string;
  description: string;
  directoryVisible: boolean;
  executivesVisible: boolean;
  members: TeamMember[];
  executives: TeamMember[];
}

export interface TransparencyDocumentItem {
  isVisible: boolean;
  documentName: string;
  documentUrl: string;
  fileName: string;
  documentId?: number;
  type?: "file" | "link";
}

export interface TransparencyCategory {
  title: string;
  visible: boolean;
  items: TransparencyDocumentItem[];
  categoryId?: number;
}

export interface BusinessProfileTransparencySection {
  categories: TransparencyCategory[];
}

export interface AnnouncementItem {
  statusActive: boolean;
  title: string;
  description: string;
  publishNow: boolean;
  publishFromDate: string;
  publishFromTime: string;
  showUntilDate: string;
  showUntilTime: string;
  logoUrl: string | null;
  comunicadoId?: number;
}

export interface BusinessProfileAnnouncementSection {
  items: AnnouncementItem[];
}

export type BusinessProfileTabId =
  | "general"
  | "about"
  | "team"
  | "transparency"
  | "announcement";
