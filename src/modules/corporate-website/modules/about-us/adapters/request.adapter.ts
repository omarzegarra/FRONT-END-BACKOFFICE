import type { AboutUsSchemaType } from "../../../schemas/about-us.schema";
import type { BackendAboutUsData } from "../types/about-us-api.types";

function toUrl(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string" && value.trim() !== "") return value;
  return "";
}

export const mapFormToRequest = (
  data: AboutUsSchemaType,
): { data: BackendAboutUsData } => {
  const { aboutUs } = data;

  return {
    data: {
      banner: {
        isVisible: aboutUs.bannerSection.isVisible ?? true,
        prefix: aboutUs.bannerSection.prefix ?? "",
        title: aboutUs.bannerSection.title ?? "",
        description: aboutUs.bannerSection.description ?? "",
        imageUrl: toUrl(aboutUs.bannerSection.image),
      },
      values: {
        isVisible: aboutUs.valuesSection.isVisible ?? true,
        title: aboutUs.valuesSection.title ?? "",
        description: aboutUs.valuesSection.description ?? "",
        cards: (aboutUs.valuesSection.values ?? []).map((v) => ({
          show: v.isVisible ?? true,
          icon: (typeof v.icon === "string" ? v.icon : toUrl(v.icon)) || "star",
          title: v.title ?? "",
          description: v.description ?? "",
        })),
      },
      socialResponsibility: {
        isVisible: aboutUs.socialResponsibilitySection.isVisible ?? true,
        prefix: aboutUs.socialResponsibilitySection.prefix ?? "",
        title: aboutUs.socialResponsibilitySection.title ?? "",
        paragraph: aboutUs.socialResponsibilitySection.paragraph ?? "",
        imageUrl: toUrl(aboutUs.socialResponsibilitySection.image),
      },
      team: {
        isVisible: aboutUs.ourTeamSection.isVisible ?? true,
        title: aboutUs.ourTeamSection.title ?? "",
        description: aboutUs.ourTeamSection.description ?? "",
      },
      directoryMembers: (aboutUs.directorySection.members ?? []).map((m) => ({
        show: m.isVisible ?? true,
        fullName: m.name ?? "",
        jobTitle: m.position ?? "",
        photoUrl: toUrl(m.photo),
        profilePdfUrl: typeof m.pdfFile === "string" ? m.pdfFile : "",
      })),
      keyExecutives: (aboutUs.mainExecutivesSection.members ?? []).map((m) => ({
        show: m.isVisible ?? true,
        fullName: m.name ?? "",
        jobTitle: m.position ?? "",
        photoUrl: toUrl(m.photo),
        profilePdfUrl: typeof m.pdfFile === "string" ? m.pdfFile : "",
      })),
      regulators: (aboutUs.supervisoryCompaniesSection.companies ?? [])
        .filter((c) => c.url?.trim())
        .map((c) => ({
          show: c.isVisible ?? true,
          websiteUrl: c.url ?? "",
          iconUrl: toUrl(c.icon),
        })),
      associations: {
        isVisible: aboutUs.associationsSection.isVisible ?? true,
        items: (aboutUs.associationsSection.associations ?? []).map((a) => ({
          show: a.isVisible ?? true,
          websiteUrl: a.url?.trim() || "",
          iconUrl: toUrl(a.icon),
        })),
      },
    },
  };
};
