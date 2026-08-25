import { AboutUsSchemaType } from "../../../schemas/about-us.schema";
import { getAboutUsDefaultValues } from "../utils";
import type { BackendAboutUsResponse } from "../types/about-us-api.types";

export const mapResponseToForm = (
  backendData: BackendAboutUsResponse | null,
): AboutUsSchemaType => {
  if (!backendData || !backendData.data) {
    return getAboutUsDefaultValues();
  }

  const { data } = backendData;

  return {
    aboutUs: {
      bannerSection: {
        isVisible: data.banner?.isVisible ?? true,
        prefix: data.banner?.prefix ?? "",
        title: data.banner?.title ?? "",
        description: data.banner?.description ?? "",
        image: data.banner?.imageUrl ?? "",
      },
      valuesSection: {
        isVisible: data.values?.isVisible ?? true,
        title: data.values?.title ?? "",
        description: data.values?.description ?? "",
        values: (data.values?.cards ?? []).map((card) => ({
          isVisible: card.show ?? true,
          icon: card.icon ?? "star",
          title: card.title ?? "",
          description: card.description ?? "",
        })),
      },
      socialResponsibilitySection: {
        isVisible: data.socialResponsibility?.isVisible ?? true,
        prefix: data.socialResponsibility?.prefix ?? "",
        title: data.socialResponsibility?.title ?? "",
        paragraph: data.socialResponsibility?.paragraph ?? "",
        image: data.socialResponsibility?.imageUrl ?? "",
      },
      ourTeamSection: {
        isVisible: data.team?.isVisible ?? true,
        title: data.team?.title ?? "",
        description: data.team?.description ?? "",
      },
      directorySection: {
        isVisible: true,
        members: (data.directoryMembers ?? []).map((member) => ({
          isVisible: member.show ?? true,
          name: member.fullName ?? "",
          position: member.jobTitle ?? "",
          photo: member.photoUrl ?? "",
          pdfFile: member.profilePdfUrl ?? "",
        })),
      },
      mainExecutivesSection: {
        isVisible: true,
        members: (data.keyExecutives ?? []).map((executive) => ({
          isVisible: executive.show ?? true,
          name: executive.fullName ?? "",
          position: executive.jobTitle ?? "",
          photo: executive.photoUrl ?? "",
          pdfFile: executive.profilePdfUrl ?? "",
        })),
      },
      supervisoryCompaniesSection: {
        isVisible: true,
        companies: (data.regulators ?? []).map((regulator) => ({
          isVisible: regulator.show ?? true,
          url: regulator.websiteUrl ?? "",
          icon: regulator.iconUrl ?? "",
        })),
      },
      associationsSection: {
        isVisible: data.associations?.isVisible ?? true,
        associations: (data.associations?.items ?? []).map((association) => ({
          isVisible: association.show ?? true,
          url: association.websiteUrl ?? "",
          icon: association.iconUrl ?? "",
        })),
      },
    },
  };
};
