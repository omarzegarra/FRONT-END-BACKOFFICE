import { Box } from "@mui/material";
import { FormProvider, UseFormReturn } from "react-hook-form";
import { AboutUsSchemaType } from "../../../schemas/about-us.schema";
import BannerSectionContainer from "../components/BannerSection/container/BannerSectionContainer";
import ValuesSectionContainer from "../components/ValuesSection/container/ValuesSectionContainer";
import SocialResponsibilitySectionContainer from "../components/SocialResponsibilitySection/container/SocialResponsibilitySectionContainer";
import OurTeamSectionContainer from "../components/OurTeamSection/container/OurTeamSectionContainer";
import SupervisoryCompaniesSectionContainer from "../components/SupervisoryCompaniesSection/container/SupervisoryCompaniesSectionContainer";
import AssociationsSectionContainer from "../components/AssociationsSection/container/AssociationsSectionContainer";

interface AboutUsContainerProps {
  methods: UseFormReturn<AboutUsSchemaType>;
  onSubmit: () => void;
  isLoading: boolean;
  onQuickSave?: () => void;
}

export const AboutUsContainer = ({
  methods,
  onSubmit,
  isLoading,
  onQuickSave,
}: AboutUsContainerProps) => {
  return (
    <FormProvider {...methods}>
      <Box
        component="form"
        onSubmit={onSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 4 }}
      >
        <BannerSectionContainer
          control={methods.control}
          nameConfig={{
            visible: "aboutUs.bannerSection.isVisible",
            prefix: "aboutUs.bannerSection.prefix",
            title: "aboutUs.bannerSection.title",
            description: "aboutUs.bannerSection.description",
            image: "aboutUs.bannerSection.image",
          }}
          onVisibilityChange={onQuickSave}
        />

        <ValuesSectionContainer
          control={methods.control}
          nameConfig={{
            visible: "aboutUs.valuesSection.isVisible",
            title: "aboutUs.valuesSection.title",
            description: "aboutUs.valuesSection.description",
            values: "aboutUs.valuesSection.values",
          }}
          onVisibilityChange={onQuickSave}
        />

        <SocialResponsibilitySectionContainer
          control={methods.control}
          nameConfig={{
            visible: "aboutUs.socialResponsibilitySection.isVisible",
            prefix: "aboutUs.socialResponsibilitySection.prefix",
            title: "aboutUs.socialResponsibilitySection.title",
            paragraph: "aboutUs.socialResponsibilitySection.paragraph",
            image: "aboutUs.socialResponsibilitySection.image",
          }}
          onVisibilityChange={onQuickSave}
        />

        <OurTeamSectionContainer
          control={methods.control}
          nameConfig={{
            visible: "aboutUs.ourTeamSection.isVisible",
            title: "aboutUs.ourTeamSection.title",
            description: "aboutUs.ourTeamSection.description",
          }}
          directoryNameConfig={{
            visible: "aboutUs.directorySection.isVisible",
            members: "aboutUs.directorySection.members",
          }}
          executivesNameConfig={{
            visible: "aboutUs.mainExecutivesSection.isVisible",
            members: "aboutUs.mainExecutivesSection.members",
          }}
          onVisibilityChange={onQuickSave}
        />

        <SupervisoryCompaniesSectionContainer
          control={methods.control}
          nameConfig={{
            visible: "aboutUs.supervisoryCompaniesSection.isVisible",
            companies: "aboutUs.supervisoryCompaniesSection.companies",
          }}
          onVisibilityChange={onQuickSave}
        />

        <AssociationsSectionContainer
          control={methods.control}
          nameConfig={{
            visible: "aboutUs.associationsSection.isVisible",
            associations: "aboutUs.associationsSection.associations",
          }}
          onVisibilityChange={onQuickSave}
        />
      </Box>
    </FormProvider>
  );
};
