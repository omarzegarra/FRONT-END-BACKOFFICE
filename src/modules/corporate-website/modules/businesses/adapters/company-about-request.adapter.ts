import type {
  ApiCompanyAboutData,
  ApiCompanyAboutIndicator,
  ApiCompanyAboutBenefitItem,
  ApiCompanyAboutHowItWorksStep,
  ApiCompanyAboutDigitalPlatforms,
  ApiCompanyAboutAdminCover,
} from "../types/company-about-api.types";
import type {
  BusinessProfileAboutSection,
  BolsappConfig,
  BolsappBenefitItem,
  BolsappHowItWorksStep,
  SafPlatformDetailConfig,
  DigitalPlatformItem,
} from "../interfaces/BusinessProfile";

function str(v: string | null | undefined): string {
  return v != null ? String(v).trim() : "";
}
function url(v: string | null | undefined): string | null {
  const s = str(v);
  return s ? s : null;
}

function adminCoverFromBolsappConfig(
  bc: BolsappConfig,
): ApiCompanyAboutAdminCover {
  const c = bc?.cover;
  const app = bc?.appStore;
  const android = bc?.googlePlay;
  return {
    isVisible: c?.visible ?? true,
    title: "",
    description: str(c?.description),
    imageUrl: url(c?.imageUrl),
    imageUrlSecondary: url(c?.logoImageUrl),
    secondaryTitle: null,
    secondaryDescription: null,
    buttonAppStore: app?.active ?? true,
    imageAppStore: url(app?.imageUrl),
    downloadLinkAppStore: str(app?.downloadLink),
    buttonAndroid: android?.active ?? true,
    imageAndroid: url(android?.imageUrl),
    downloadLinkAndroid: str(android?.downloadLink),
  };
}

function adminCoverFromFondos(
  fc: SafPlatformDetailConfig | null | undefined,
): ApiCompanyAboutAdminCover {
  if (!fc) {
    return {
      title: "",
      description: "",
      imageUrl: null,
      imageUrlSecondary: null,
      secondaryTitle: null,
      secondaryDescription: null,
      videoUrl: null,
      buttonAppStore: true,
      imageAppStore: null,
      downloadLinkAppStore: "",
      buttonAndroid: true,
      imageAndroid: null,
      downloadLinkAndroid: "",
    };
  }
  const p = fc.portada;
  const b = fc.beneficios;
  return {
    isVisible: p?.visible ?? true,
    title: str(p?.title),
    description: str(p?.description),
    imageUrl: url(p?.imageUrl),
    imageUrlSecondary: url(b?.imageUrl),
    secondaryTitle: str(p?.secondaryTitle) || null,
    secondaryDescription: str(p?.secondaryDescription) || null,
    videoUrl: str(p?.videoUrl) || null,
    buttonAppStore: true,
    imageAppStore: null,
    downloadLinkAppStore: "",
    buttonAndroid: true,
    imageAndroid: null,
    downloadLinkAndroid: "",
  };
}

function mapBenefitToApi(
  item: BolsappBenefitItem,
  sortOrder: number,
): ApiCompanyAboutBenefitItem {
  const title = str(item.title);
  const description = str(item.description);
  return {
    icon: undefined,
    iconUrl: url(item.iconUrl) ?? null,
    imageUrl: null,
    title,
    titleContent: title,
    descriptionOfContent: description,
    prefix: "",
    isVisible: item.show,
    description,
    benefitDetails: description
      ? [{ isVisible: true, title, description, sortOrder: 1 }]
      : [],
    sortOrder,
  };
}

function mapStepToApi(
  step: BolsappHowItWorksStep,
): ApiCompanyAboutHowItWorksStep {
  return {
    id: step.id,
    isVisible: step.visible ?? true,
    stepNumber: step.stepNumber,
    title: str(step.title),
    description: str(step.description),
    imageUrl: url(step.imageUrl),
  };
}

function hasFondosData(
  fc: SafPlatformDetailConfig | null | undefined,
): boolean {
  if (!fc) return false;
  const p = fc.portada;
  const b = fc.beneficios;
  const items = b?.items ?? [];
  const hasItems = items.some(
    (i) => str(i.contentTitle) || str(i.contentDescription),
  );
  return !!(
    str(p?.title) ||
    str(p?.imageUrl) ||
    str(p?.description) ||
    str(p?.secondaryTitle) ||
    str(p?.secondaryDescription) ||
    str(b?.imageUrl) ||
    str(b?.prefix) ||
    str(b?.title) ||
    hasItems
  );
}

function fondosToBenefitItem(
  fc: SafPlatformDetailConfig | null | undefined,
  sortOrder: number,
): ApiCompanyAboutBenefitItem | null {
  if (!fc) return null;
  const b = fc.beneficios;
  const prefix = str(b?.prefix);
  const sectionTitle = str(b?.title);
  const rawItems = b?.items ?? [];
  const items = rawItems.length
    ? rawItems
    : [{ contentTitle: "", contentDescription: "" }];
  const benefitDetails = items
    .map((item, i) => ({
      title: str(item.contentTitle),
      description: str(item.contentDescription),
      sortOrder: i + 1,
    }))
    .filter((d) => d.title || d.description);
  const first = benefitDetails[0];
  const title = sectionTitle || (first?.title ?? "");
  const desc = first?.description ?? "";
  if (!prefix && !sectionTitle && benefitDetails.length === 0) return null;
  return {
    isVisible: b?.visible ?? true,
    icon: undefined,
    iconUrl: null,
    imageUrl: null,
    prefix,
    title: sectionTitle || title,
    titleContent: first?.title ?? "",
    descriptionOfContent: first?.description ?? "",
    description: desc,
    benefitDetails: benefitDetails.length
      ? benefitDetails.map((d) => ({
          isVisible: true,
          title: d.title,
          description: d.description,
          sortOrder: d.sortOrder,
        }))
      : desc
        ? [{ isVisible: true, title, description: desc, sortOrder: 1 }]
        : [],
    sortOrder,
  };
}

function buildPlatformPayload(
  platform: DigitalPlatformItem,
  config: BolsappConfig,
  sortOrder: number,
): ApiCompanyAboutDigitalPlatforms {
  const bc = config ?? ({} as BolsappConfig);
  const benefitItems: ApiCompanyAboutBenefitItem[] = (
    bc.benefits?.benefits ?? []
  ).map((b, i) => mapBenefitToApi(b, i + 1));
  return {
    isVisible: platform.isVisible ?? true,
    title: str(platform.title),
    imageUrl: url(platform.imageUrl),
    shortDescription: str(platform.shortDescription),
    url: str(platform.url) || undefined,
    sortOrder,
    adminCover: adminCoverFromBolsappConfig(bc),
    howItWorks: {
      isVisible: bc.howItWorks?.visible ?? true,
      title: str(bc.howItWorks?.title),
      description: str(bc.howItWorks?.description),
      steps: (bc.howItWorks?.steps ?? []).map(mapStepToApi),
      deletedIds: bc.howItWorks?.deletedIds ?? [],
    },
    cta: {
      isVisible: bc.cta?.visible ?? true,
      title: str(bc.cta?.title),
      description: str(bc.cta?.description),
      buttonText: str(bc.cta?.buttonText),
      buttonRegisterURL: str(bc.cta?.registrationUrl),
      buttonLoginURL: str(bc.cta?.loginUrl),
      imageUrl: url(bc.cta?.imageUrl) ?? null,
    },
    benefits:
      benefitItems.length > 0
        ? { isVisible: true, items: benefitItems }
        : undefined,
  };
}

export function mapSectionToCompanyAboutRequest(
  section: BusinessProfileAboutSection,
): ApiCompanyAboutData {
  const bolsapp = section.bolsappConfig ?? ({} as BolsappConfig);
  const cambipoint = section.cambipointConfig ?? ({} as BolsappConfig);
  const fondosInv = section.fondosInversionConfig;
  const fondosMut = section.fondosMutuosConfig;
  const platforms = section.plataformasDigitales ?? [];
  const firstPlatformTitle = str(platforms[0]?.title).toLowerCase();
  const isSAB = firstPlatformTitle.includes("bolsapp");
  const useFondos =
    !isSAB && (hasFondosData(fondosInv) || hasFondosData(fondosMut));

  const defaultPlatform = { title: "", imageUrl: null, shortDescription: "", url: "" };
  const platformPayloads: ApiCompanyAboutDigitalPlatforms[] = [
    buildPlatformPayload(platforms[0] ?? defaultPlatform, bolsapp, 1),
    buildPlatformPayload(platforms[1] ?? defaultPlatform, cambipoint, 2),
  ];

  if (useFondos) {
    platformPayloads[0].adminCover = adminCoverFromFondos(fondosInv);
    platformPayloads[1].adminCover = adminCoverFromFondos(fondosMut);
    const benefitInv = fondosToBenefitItem(fondosInv, 1);
    const benefitMut = fondosToBenefitItem(fondosMut, 2);
    platformPayloads[0].benefits =
      benefitInv != null
        ? {
            isVisible: section.fondosInversionConfig?.beneficios?.visible ?? true,
            items: [benefitInv],
          }
        : undefined;
    platformPayloads[1].benefits =
      benefitMut != null
        ? {
            isVisible: section.fondosMutuosConfig?.beneficios?.visible ?? true,
            items: [benefitMut],
          }
        : undefined;
  } else if (isSAB) {
    platformPayloads[0].benefits =
      (bolsapp.benefits?.benefits ?? []).length > 0
        ? {
            isVisible: section.bolsappConfig?.benefits?.visible ?? true,
            items: (bolsapp.benefits?.benefits ?? []).map((b, i) =>
              mapBenefitToApi(b, i + 1),
            ),
          }
        : undefined;
    platformPayloads[1].benefits =
      (cambipoint.benefits?.benefits ?? []).length > 0
        ? {
            isVisible: section.cambipointConfig?.benefits?.visible ?? true,
            items: (cambipoint.benefits?.benefits ?? []).map((b, i) =>
              mapBenefitToApi(b, i + 1),
            ),
          }
        : undefined;
  }

  const indicators: ApiCompanyAboutIndicator[] = (
    section.nosotrosIndicators ?? []
  ).map((item, i) => ({
    isVisible: true,
    label: str(item.indicator),
    value: str(item.value),
    sortOrder: i + 1,
  }));

  const hasDigitalPlatforms = isSAB || useFondos;
  const digitalPlatformsPayload: ApiCompanyAboutData["digitalPlatforms"] =
    hasDigitalPlatforms
      ? {
          isVisible: section.plataformasDigitalesVisible ?? true,
          items: platformPayloads,
        }
      : undefined;

  return {
    coverPage: {
      isVisible: section.portadaVisible ?? true,
      prefix: str(section.prefix),
      title: str(section.title),
      imageUrl: url(section.imageUrl),
    },
    aboutUs: {
      isVisible: section.nosotrosVisible ?? true,
      prefix: str(section.nosotrosPrefix),
      title: str(section.nosotrosTitle),
      description: str(section.nosotrosDescription),
      indicators: indicators.length ? indicators : undefined,
    },
    digitalPlatforms: digitalPlatformsPayload,
  };
}
