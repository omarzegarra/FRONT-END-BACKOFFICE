import { Box } from "@mui/material";
import { UseFormReturn } from "react-hook-form";
import { HomeSchemaType } from "../../../schemas/home.schema";
import { HeroSectionContainer } from "../components/HeroSection/container/HeroSectionContainer";
import { AboutUsSectionContainer } from "../components/AboutUsSection/container/AboutUsSectionContainer";
import { CookiesSectionContainer } from "../components/CookiesSection/container/CookiesSectionContainer";
import { OurCompaniesSectionContainer } from "../components/OurCompaniesSection/container/OurCompaniesSectionContainer";
import { ContactSectionContainer } from "../components/ContactSection/container/ContactSectionContainer";
import { FeaturedNewsSectionContainer } from "../components/FeaturedNewsSection/container/FeaturedNewsSectionContainer";

interface HomeContainerProps {
  methods: UseFormReturn<HomeSchemaType>;
  onSubmit: () => void;
  onQuickSave: () => void;
  isLoading: boolean;
}

export const HomeContainer = ({
  methods,
  onSubmit,
  onQuickSave,
  isLoading,
}: HomeContainerProps) => {
  const { control } = methods;

  return (
    <Box className="flex flex-col gap-6 h-full overflow-y-auto">
      <HeroSectionContainer
        control={control}
        nameConfig={{
          title: "home.heroSection.title",
          description: "home.heroSection.description",
          visible: "home.heroSection.isVisible",
          image: "home.heroSection.image",
          showVideo: "home.heroSection.showVideo",
          videoUrl: "home.heroSection.videoUrl",
        }}
        onVisibilityChange={onQuickSave}
      />

      <CookiesSectionContainer
        control={control}
        nameConfig={{
          cookiePolicy: "home.cookiesSection.cookiePolicy",
          cookiePolicyUrl: "home.cookiesSection.cookiePolicyUrl",
          cookiePopupConfig: "home.cookiesSection.cookiePopupConfig",
          requiredCookies: "home.cookiesSection.requiredCookies",
          optionalCookies: "home.cookiesSection.optionalCookies",
        }}
      />

      <AboutUsSectionContainer
        control={control}
        nameConfig={{
          visible: "home.aboutUsSection.isVisible",
          prefix: "home.aboutUsSection.prefix",
          title: "home.aboutUsSection.title",
          description: "home.aboutUsSection.description",
          buttonText: "home.aboutUsSection.buttonText",
          buttonUrl: "home.aboutUsSection.buttonUrl",
          image: "home.aboutUsSection.image",
          stats: "home.aboutUsSection.stats",
        }}
        onVisibilityChange={onQuickSave}
      />

      <OurCompaniesSectionContainer
        control={control}
        nameConfig={{
          visible: "home.ourCompaniesSection.isVisible",
          title: "home.ourCompaniesSection.title",
          description: "home.ourCompaniesSection.description",
          companies: "home.ourCompaniesSection.companies",
        }}
        onVisibilityChange={onQuickSave}
      />

      <ContactSectionContainer
        control={control}
        nameConfig={{
          visible: "home.contactSection.isVisible",
          mainImage: "home.contactSection.mainImage",
          buttonText: "home.contactSection.buttonText",
          confirmationImage: "home.contactSection.confirmationImage",
          confirmationTitle: "home.contactSection.confirmationTitle",
          confirmationDescription: "home.contactSection.confirmationDescription",
        }}
        onVisibilityChange={onQuickSave}
      />

      <FeaturedNewsSectionContainer
        control={control}
        nameConfig={{
          visible: "home.featuredNewsSection.isVisible",
          title: "home.featuredNewsSection.title",
          buttonText: "home.featuredNewsSection.buttonText",
          buttonUrl: "home.featuredNewsSection.buttonUrl",
          news: "home.featuredNewsSection.news",
        }}
        onVisibilityChange={onQuickSave}
      />
    </Box>
  );
};
