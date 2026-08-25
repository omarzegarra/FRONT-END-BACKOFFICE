import type { AboutUsSchemaType } from "../../../schemas/about-us.schema";

export const getAboutUsDefaultValues = (): AboutUsSchemaType => ({
  aboutUs: {
    bannerSection: {
      isVisible: true,
      prefix: "",
      title: "",
      description: "",
      image: null,
    },
    valuesSection: {
      isVisible: true,
      title: "",
      description: "",
      values: Array.from({ length: 5 }, () => ({
        isVisible: true,
        icon: null,
        title: "",
        description: "",
      })),
    },
    socialResponsibilitySection: {
      isVisible: true,
      prefix: "",
      title: "",
      paragraph: "",
      image: null,
    },
    ourTeamSection: {
      isVisible: true,
      title: "",
      description: "",
    },
    directorySection: {
      isVisible: true,
      members: [],
    },
    mainExecutivesSection: {
      isVisible: true,
      members: [],
    },
    supervisoryCompaniesSection: {
      isVisible: true,
      companies: [
        { isVisible: true, url: "", icon: null },
        { isVisible: true, url: "", icon: null },
      ],
    },
    associationsSection: {
      isVisible: true,
      associations: [],
    },
  },
});
