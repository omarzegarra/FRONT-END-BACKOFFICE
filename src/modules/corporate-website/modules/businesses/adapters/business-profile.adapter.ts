import type { Business } from "../interfaces/Business";
import type {
  BusinessProfileGeneralInfo,
  BusinessProfileAboutSection,
  BusinessProfileTeamSection,
  BusinessProfileTransparencySection,
  BusinessProfileAnnouncementSection,
  AnnouncementItem,
  TeamMember,
  BolsappConfig,
  BolsappBenefitItem,
  BolsappHowItWorksStep,
  SafPlatformDetailConfig,
} from "../interfaces/BusinessProfile";

const defaultSafPlatformConfig: SafPlatformDetailConfig = {
  portada: {
    visible: true,
    title: "",
    description: "",
    imageUrl: null,
    secondaryTitle: "",
    secondaryDescription: "",
  },
  beneficios: {
    visible: true,
    prefix: "",
    title: "",
    imageUrl: null,
    items: [{ contentTitle: "", contentDescription: "" }],
  },
};

export function businessToGeneralInfo(
  _b: Business,
): BusinessProfileGeneralInfo {
  return {
    companyName: "",
    abbreviation: "",
    primaryColor: "",
    sortOrder: 0,
    clientRegistrationButtonActive: false,
    clientRegistrationButtonLink: "",
    myAccountButtonActive: false,
    myAccountButtonLink: "",
    whistleblowingChannelButtonActive: false,
    whistleblowingChannelButtonLink: "",
    colorLogoUrl: null,
  };
}

const defaultBolsappBenefit: BolsappBenefitItem = {
  show: true,
  iconUrl: null,
  title: "",
  description: "",
};

function defaultBolsappHowItWorksSteps(): BolsappHowItWorksStep[] {
  return [1, 2, 3, 4, 5].map((stepNumber) => ({
    stepNumber,
    title: "",
    description: "",
    imageUrl: null,
  }));
}

const defaultBolsappConfig: BolsappConfig = {
  cover: { visible: true, imageUrl: null, logoImageUrl: null, description: "" },
  appStore: { active: true, imageUrl: null, downloadLink: "" },
  googlePlay: { active: true, imageUrl: null, downloadLink: "" },
  benefits: {
    visible: true,
    benefits: [{ ...defaultBolsappBenefit }],
  },
  howItWorks: {
    visible: true,
    title: "",
    description: "",
    steps: defaultBolsappHowItWorksSteps(),
  },
  cta: {
    visible: true,
    title: "",
    description: "",
    buttonText: "",
    imageUrl: null,
    registrationUrl: "",
    loginUrl: "",
  },
};

export function businessToAboutSection(
  _b: Business,
): BusinessProfileAboutSection {
  return {
    portadaVisible: true,
    prefix: "",
    title: "",
    imageUrl: null,
    nosotrosVisible: true,
    nosotrosPrefix: "",
    nosotrosTitle: "",
    nosotrosDescription: "",
    nosotrosIndicators: [
      { indicator: "", value: "" },
      { indicator: "", value: "" },
      { indicator: "", value: "" },
    ],
    plataformasDigitalesVisible: true,
    plataformasDigitales: [
      { title: "", imageUrl: null, shortDescription: "" },
      { title: "", imageUrl: null, shortDescription: "" },
    ],
    bolsappConfig: defaultBolsappConfig,
    cambipointConfig: { ...defaultBolsappConfig },
    fondosInversionConfig: JSON.parse(JSON.stringify(defaultSafPlatformConfig)),
    fondosMutuosConfig: JSON.parse(JSON.stringify(defaultSafPlatformConfig)),
  };
}

const defaultTeamMember: TeamMember = {
  isVisible: false,
  name: "",
  position: "",
  photo: null,
  pdfFileName: "",
};

export function businessToTeamSection(
  _b: Business,
): BusinessProfileTeamSection {
  return {
    teamVisible: true,
    title: "",
    description: "",
    directoryVisible: true,
    executivesVisible: true,
    members: [defaultTeamMember],
    executives: [defaultTeamMember],
  };
}

export function businessToTransparencySection(
  _b: Business,
): BusinessProfileTransparencySection {
  return { categories: [] };
}

const defaultAnnouncementItem: AnnouncementItem = {
  statusActive: true,
  title: "",
  description: "",
  publishNow: true,
  publishFromDate: "",
  publishFromTime: "",
  showUntilDate: "",
  showUntilTime: "",
  logoUrl: null,
};

export function businessToAnnouncementSection(
  _b: Business,
): BusinessProfileAnnouncementSection {
  return { items: [] };
}
