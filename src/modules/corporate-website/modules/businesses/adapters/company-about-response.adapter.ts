import type {
  ApiCompanyAboutData,
  ApiCompanyAboutBenefitItem,
  ApiCompanyAboutHowItWorksStep,
  ApiCompanyAboutDigitalPlatforms,
  ApiCompanyAboutDigitalPlatformsSection,
  ApiCompanyAboutAdminCover,
} from "../types/company-about-api.types";
import type {
  BusinessProfileAboutSection,
  AboutIndicatorItem,
  DigitalPlatformItem,
  BolsappConfig,
  BolsappBenefitItem,
  BolsappHowItWorksStep,
  BolsappCtaConfig,
  SafPlatformDetailConfig,
} from "../interfaces/BusinessProfile";

function str(v: string | null | undefined): string {
  return v != null ? String(v).trim() : "";
}
function url(v: string | null | undefined): string | null {
  const s = str(v);
  return s ? s : null;
}

function getAc<T>(
  ac: ApiCompanyAboutAdminCover | null | undefined,
  backendKey: string,
): T | undefined {
  if (!ac) return undefined;
  const raw = ac as Record<string, unknown>;
  const v = raw[backendKey];
  return v !== undefined && v !== null ? (v as T) : undefined;
}

const defaultSafPlatform: SafPlatformDetailConfig = {
  portada: {
    visible: true,
    title: "",
    description: "",
    imageUrl: null,
    secondaryTitle: "",
    secondaryDescription: "",
    videoUrl: null,
  },
  beneficios: {
    visible: true,
    prefix: "",
    title: "",
    imageUrl: null,
    items: [{ contentTitle: "", contentDescription: "" }],
  },
};

function cloneDefaultSaf(): SafPlatformDetailConfig {
  return JSON.parse(JSON.stringify(defaultSafPlatform));
}

function mapApiBenefitToBolsapp(
  item: ApiCompanyAboutBenefitItem,
): BolsappBenefitItem {
  return {
    show: item.isVisible ?? true,
    iconUrl: url(item.iconUrl),
    title: str(item.title),
    description: str(item.description ?? item["description of content"]),
  };
}

function mapApiStepToBolsapp(
  step: ApiCompanyAboutHowItWorksStep,
): BolsappHowItWorksStep {
  return {
    id: step.id,
    stepNumber: step.stepNumber ?? 0,
    title: str(step.title),
    description: str(step.description),
    imageUrl: url(step.imageUrl),
    visible: step.isVisible ?? true,
  };
}

function buildBolsappConfigFromPlatform(
  platform: ApiCompanyAboutDigitalPlatforms | null | undefined,
  _rootBenefits?: unknown,
  rootBenefitsVisible?: boolean,
): BolsappConfig {
  const ac = platform?.adminCover;
  const benefits = platform?.benefits ?? {};
  const howItWorks = platform?.howItWorks ?? {};
  const cta = platform?.cta ?? {};

  const benefitItems = (benefits.items ?? [])
    .slice()
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  const bolsappBenefits: BolsappBenefitItem[] =
    benefitItems.length > 0
      ? benefitItems.map(mapApiBenefitToBolsapp)
      : [{ show: true, iconUrl: null, title: "", description: "" }];

  const steps = (howItWorks.steps ?? [])
    .slice()
    .sort((a, b) => (a.stepNumber ?? 0) - (b.stepNumber ?? 0));
  const howItWorksSteps: BolsappHowItWorksStep[] = steps.map(mapApiStepToBolsapp);

  const coverImageUrl = ac ? url(ac.imageUrl) : null;
  const coverLogoUrl = ac ? url(ac.imageUrlSecondary) : null;

  const appStoreActive = ac?.buttonAppStore ?? true;
  const appStoreImage = ac ? url(ac.imageAppStore) : null;
  const appStoreLink = ac ? str(ac.downloadLinkAppStore) : "";

  const androidActive = ac?.buttonAndroid ?? true;
  const androidImage = ac ? url(ac.imageAndroid) : null;
  const androidLink = ac ? str(ac.downloadLinkAndroid) : "";

  const benefitsVisible = rootBenefitsVisible ?? platform?.benefits?.isVisible ?? true;

  return {
    cover: {
      visible: ac?.isVisible ?? true,
      imageUrl: coverImageUrl,
      logoImageUrl: coverLogoUrl,
      description: ac ? str(ac.description) : "",
    },
    appStore: {
      active: appStoreActive,
      imageUrl: appStoreImage,
      downloadLink: appStoreLink,
    },
    googlePlay: {
      active: androidActive,
      imageUrl: androidImage,
      downloadLink: androidLink,
    },
    benefits: { visible: benefitsVisible, benefits: bolsappBenefits },
    howItWorks: {
      visible: howItWorks?.isVisible ?? true,
      title: str(howItWorks.title),
      description: str(howItWorks.description),
      steps: howItWorksSteps,
    },
    cta: {
      visible: cta?.isVisible ?? true,
      title: str(cta.title),
      description: str(cta.description),
      buttonText: str(cta.buttonText),
      imageUrl: url(cta.imageUrl) ?? null,
      registrationUrl: str(cta.buttonRegisterURL),
      loginUrl: str(cta.buttonLoginURL),
    },
  };
}

function buildBeneficiosFromApiItem(
  apiItem: ApiCompanyAboutBenefitItem | undefined,
  adminCover: ApiCompanyAboutAdminCover | null | undefined,
): SafPlatformDetailConfig["beneficios"] {
  if (!apiItem) {
    return {
      visible: true,
      prefix: "",
      title: "",
      imageUrl: null,
      items: [{ contentTitle: "", contentDescription: "" }],
    };
  }
  const details = (apiItem.benefitDetails ?? [])
    .slice()
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  const items =
    details.length > 0
      ? details.map((d) => ({
          contentTitle: str(d.title),
          contentDescription: str(d.description),
        }))
      : [
          {
            contentTitle: str(apiItem.titleContent ?? apiItem.title),
            contentDescription: str(
              apiItem.descriptionOfContent ?? apiItem.description,
            ),
          },
        ];
  const imageUrl = url(adminCover?.imageUrlSecondary);
  return {
    visible: apiItem.isVisible ?? true,
    prefix: str(apiItem.prefix),
    title: str(apiItem.title),
    imageUrl,
    items,
  };
}

export function mapCompanyAboutToSection(
  api: ApiCompanyAboutData | null | undefined,
): BusinessProfileAboutSection {
  if (!api) {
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
        { isVisible: true, title: "", imageUrl: null, shortDescription: "", url: "" },
        { isVisible: true, title: "", imageUrl: null, shortDescription: "", url: "" },
      ],
      bolsappConfig: buildBolsappConfigFromPlatform(undefined, undefined),
      cambipointConfig: buildBolsappConfigFromPlatform(undefined, undefined),
      fondosInversionConfig: cloneDefaultSaf(),
      fondosMutuosConfig: cloneDefaultSaf(),
    };
  }

  const cover = api.coverPage ?? {};
  const aboutUs = api.aboutUs ?? {};
  const digitalRaw = api.digitalPlatforms;
  const digitalSection =
    digitalRaw != null && "items" in digitalRaw
      ? (digitalRaw as ApiCompanyAboutDigitalPlatformsSection)
      : null;
  const digitalList: ApiCompanyAboutDigitalPlatforms[] =
    digitalSection?.items ?? [];
  const plataformasDigitalesVisible = digitalSection?.isVisible ?? true;

  const indicators: AboutIndicatorItem[] = (aboutUs.indicators ?? [])
    .slice()
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((i) => ({ indicator: str(i.label), value: str(i.value) }));
  while (indicators.length < 3) indicators.push({ indicator: "", value: "" });

  const plataformas: DigitalPlatformItem[] = digitalList.map((d) => ({
    isVisible: d.isVisible ?? true,
    title: str(d.title),
    imageUrl: url(d.imageUrl),
    shortDescription: str(d.shortDescription),
    url: str(d.url),
  }));
  while (plataformas.length < 2) {
    plataformas.push({ isVisible: true, title: "", imageUrl: null, shortDescription: "", url: "" });
  }

  const platforms = digitalList
    .slice()
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  const plat0 = platforms[0];
  const plat1 = platforms[1];
  const safFInversionBenefit = (plat0?.benefits?.items ?? []).find(
    (x) => (x.sortOrder ?? 0) === 1,
  ) ?? (plat0?.benefits?.items ?? [])[0];
  const safFMutuosBenefit = (plat1?.benefits?.items ?? []).find(
    (x) => (x.sortOrder ?? 0) === 2,
  ) ?? (plat1?.benefits?.items ?? [])[0];

  return {
    portadaVisible: cover.isVisible ?? true,
    prefix: str(cover.prefix),
    title: str(cover.title),
    imageUrl: url(cover.imageUrl),
    nosotrosVisible: aboutUs.isVisible ?? true,
    nosotrosPrefix: str(aboutUs.prefix),
    nosotrosTitle: str(aboutUs.title),
    nosotrosDescription: str(aboutUs.description),
    nosotrosIndicators: indicators,
    plataformasDigitalesVisible,
    plataformasDigitales: plataformas,
    bolsappConfig: buildBolsappConfigFromPlatform(
      plat0,
      undefined,
      plat0?.benefits?.isVisible,
    ),
    cambipointConfig: buildBolsappConfigFromPlatform(
      plat1,
      undefined,
      plat1?.benefits?.isVisible,
    ),
    fondosInversionConfig: {
      portada: {
        visible: plat0?.adminCover?.isVisible ?? true,
        title: str(plat0?.adminCover?.title),
        description: str(plat0?.adminCover?.description),
        imageUrl: url(plat0?.adminCover?.imageUrl),
        secondaryTitle: str(plat0?.adminCover?.secondaryTitle),
        secondaryDescription: str(plat0?.adminCover?.secondaryDescription),
        videoUrl: url(plat0?.adminCover?.videoUrl),
      },
      beneficios: buildBeneficiosFromApiItem(
        safFInversionBenefit,
        plat0?.adminCover,
      ),
    },
    fondosMutuosConfig: {
      portada: {
        visible: plat1?.adminCover?.isVisible ?? true,
        title: str(plat1?.adminCover?.title),
        description: str(plat1?.adminCover?.description),
        imageUrl: url(plat1?.adminCover?.imageUrl),
        secondaryTitle: str(plat1?.adminCover?.secondaryTitle),
        secondaryDescription: str(plat1?.adminCover?.secondaryDescription),
        videoUrl: url(plat1?.adminCover?.videoUrl),
      },
      beneficios: buildBeneficiosFromApiItem(
        safFMutuosBenefit,
        plat1?.adminCover,
      ),
    },
  };
}
