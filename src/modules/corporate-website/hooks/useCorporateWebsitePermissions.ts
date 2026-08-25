import { useMemo } from "react";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { PageType } from "../interfaces";

interface AllowedPage {
  pageType: PageType;
  path: string;
  label: string;
}

export const useCorporateWebsitePermissions = () => {
  const options = useNavigationStore((state) => state.options);
  const moduleSelected = useNavigationStore((state) => state.moduleSelected);

  const allowedPages = useMemo<AllowedPage[]>(() => {
    if (moduleSelected?.pathName !== "corporate-website") {
      return [];
    }

    if (!options || options.length === 0) {
      return [];
    }

    const pathNameToPageType: Record<string, PageType> = {
      home: "home",
      "about-us": "about-us",
      nosotros: "about-us",
      pages: "home",
      businesses: "businesses",
      news: "news",
      leads: "leads",
      legal: "legal",
      "data-protection": "legal",
      "terms-and-conditions": "legal",
      "complaints-book": "legal",
      configuration: "configuration",
      general: "configuration",
      form: "configuration",
      products: "products",
    };

    return options
      .filter((option) => {
        if (option.accesos === "N") return false;
        if (option.accesos === "Y") return true;
        if (
          option.accesos === undefined ||
          option.accesos === null ||
          option.accesos === ""
        )
          return true;
        return false;
      })
      .map((option) => {
        let pageType: PageType | null = null;

        if (option.pathName) {
          pageType = pathNameToPageType[option.pathName] || null;
        }

        if (!pageType && option.path) {
          if (option.path.includes("/home")) {
            pageType = "home";
          } else if (
            option.path.includes("/about-us") ||
            option.path.includes("/nosotros")
          ) {
            pageType = "about-us";
          } else if (option.path.includes("/businesses")) {
            pageType = "businesses";
          } else if (option.path.includes("/news")) {
            pageType = "news";
          } else if (option.path.includes("/leads")) {
            pageType = "leads";
          } else if (
            option.path.includes("/data-protection") ||
            option.path.includes("/terms-and-conditions") ||
            option.path.includes("/complaints-book")
          ) {
            pageType = "legal";
          } else if (option.path.includes("/general") || option.path.includes("/form")) {
            pageType = "configuration";
          } else if (option.path.includes("/products")) {
            pageType = "products";
          }
        }

        if (!pageType) return null;

        return {
          pageType,
          path: option.path,
          label: option.label || option.description,
        };
      })
      .filter((page): page is AllowedPage => page !== null)
      .filter(
        (page, index, self) =>
          index === self.findIndex((p) => p.pageType === page.pageType),
      );
  }, [options, moduleSelected]);

  const hasAccess = (pageType: PageType): boolean => {
    return allowedPages.some((page) => page.pageType === pageType);
  };

  const getDefaultPage = (): PageType | null => {
    return allowedPages.length > 0 ? allowedPages[0].pageType : null;
  };

  return {
    allowedPages,
    hasAccess,
    getDefaultPage,
  };
};
