import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { useHome } from "../modules/home/hooks/useHome";
import { useAboutUs } from "../modules/about-us/hooks/useAboutUs";
import { useLegal } from "../modules/legal/hooks/useLegal";
import { useConfiguration } from "../modules/configuration/hooks/useConfiguration";
import { useLeads } from "../modules/leads/hooks/useLeads";
import { PageType } from "../interfaces";
import { LEGAL_TABS, type LegalTabId } from "../modules/legal/constants";
import {
  CONFIGURATION_TABS,
  type ConfigurationTabId,
} from "../modules/configuration/constants";
import { LEADS_TABS } from "../modules/leads/constants";
import { type LeadsTabId } from "../modules/leads/interfaces/Leads";

interface UseCorporateWebsiteProps {
  pageType: PageType;
  legalSlug?: LegalTabId;
  configurationSlug?: ConfigurationTabId;
  leadsSlug?: LeadsTabId;
}

export const useCorporateWebsite = ({
  pageType,
  legalSlug,
  configurationSlug,
  leadsSlug,
}: UseCorporateWebsiteProps) => {
  const router = useRouter();
  const setModule = useNavigationStore((state) => state.setModule);
  const moduleSelected = useNavigationStore((state) => state.moduleSelected);

  const isHomePage = pageType === "home";
  const isAboutUsPage = pageType === "about-us";
  const isLegalPage = pageType === "legal";
  const isConfigurationPage = pageType === "configuration";
  const isLeadsPage = pageType === "leads";

  const homeLogic = useHome(isHomePage);
  const aboutUsLogic = useAboutUs(isAboutUsPage);
  const legalLogic = useLegal(
    isLegalPage ? legalSlug : undefined,
    isLegalPage,
  );
  const configurationLogic = useConfiguration(
    isConfigurationPage ? configurationSlug : undefined,
    isConfigurationPage,
  );
  const leadsLogic = useLeads(
    leadsSlug ?? "leads-contact",
    isLeadsPage,
  );

  useEffect(() => {
    const code =
      moduleSelected?.pathName === "corporate-website" &&
      moduleSelected?.code != null
        ? moduleSelected.code
        : 0;
    setModule(
      code,
      "Mantenimiento Web Coril",
      "/intranet/corporate-website",
      "corporate-website",
    );
  }, [setModule, moduleSelected?.pathName, moduleSelected?.code]);

  const currentLogic =
    pageType === "home"
      ? homeLogic
      : pageType === "about-us"
        ? aboutUsLogic
        : pageType === "legal"
          ? legalLogic
          : pageType === "configuration"
            ? configurationLogic
            : null;

  const leadsTabConfig =
    LEADS_TABS.find((t) => t.id === leadsSlug) ?? LEADS_TABS[0];

  const pageTitle =
    pageType === "home"
      ? "Inicio"
      : pageType === "about-us"
        ? "Nosotros"
        : pageType === "news"
          ? "Noticias"
          : pageType === "legal"
            ? legalLogic.pageTitleForCurrentTab
            : pageType === "configuration"
              ? configurationLogic.pageTitleForCurrentTab
              : pageType === "leads"
                ? leadsTabConfig.pageTitle
                : pageType === "products"
                  ? "Productos"
                  : "Empresas";

  const handlePageChange = (newPage: PageType) => {
    if (newPage === "home") {
      router.push("/intranet/corporate-website/home");
    } else if (newPage === "about-us") {
      router.push("/intranet/corporate-website/about-us");
    } else if (newPage === "businesses") {
      router.push("/intranet/corporate-website/businesses");
    } else if (newPage === "news") {
      router.push("/intranet/corporate-website/news");
    } else if (newPage === "legal") {
      router.push(LEGAL_TABS[0].path);
    } else if (newPage === "configuration") {
      router.push(CONFIGURATION_TABS[0].path);
    } else if (newPage === "leads") {
      router.push(LEADS_TABS[0].path);
    } else if (newPage === "products") {
      router.push("/intranet/corporate-website/products");
    }
  };

  return {
    currentLogic,
    pageTitle,
    handlePageChange,
    homeLogic,
    aboutUsLogic,
    legalLogic,
    configurationLogic,
    leadsLogic,
  };
};
