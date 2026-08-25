"use client";

import { useRouter } from "next/navigation";
import { Box } from "@mui/material";
import { toast } from "react-toastify";
import { PageHeader } from "modules/corporate-website/shared/PageHeader";
import { CORPORATE_WEBSITE_CONTAINER_STYLES } from "modules/corporate-website/constants";
import { useBusinessProfile } from "modules/corporate-website/modules/businesses/hooks/useBusinessProfile";
import {
  type BolsappConfig,
  type BusinessProfileTabId,
} from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";
import { getTabPath } from "modules/corporate-website/modules/businesses/utils";
import { BusinessProfileTabs } from "modules/corporate-website/modules/businesses/components/shared";
import { sabAppConfigSchema } from "modules/corporate-website/schemas/sab-apps.schema";
import { SabAppsPlatformAdminContainer } from "./container/SabAppsPlatformAdminContainer";
import type {
  SabAppSlug,
  SabAppsPlatformAdminViewProps,
} from "./interfaces/SabAppsPlatformAdminProps";

const CONTENT_AREA_SX = {
  ...CORPORATE_WEBSITE_CONTAINER_STYLES.contentArea,
  marginTop: 0,
  paddingBottom: "24px",
  flex: 1,
  minHeight: 0,
  overflow: "auto" as const,
};

const WHITE_CARD_SX = {
  backgroundColor: "#fff",
  borderRadius: "12px",
  boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  padding: "24px",
};

const CONFIG_KEY_MAP: Record<SabAppSlug, "bolsappConfig" | "cambipointConfig"> =
  {
    bolsapp: "bolsappConfig",
    cambipoint: "cambipointConfig",
  };

const BENEFITS_TITLE_MAP: Partial<Record<SabAppSlug, string>> = {
  cambipoint: "Beneficios de Cambipoint",
};

function getFirstValidationMessage(errors: unknown): string | null {
  if (!errors || typeof errors !== "object") return null;

  if (
    "inner" in (errors as Record<string, unknown>) &&
    Array.isArray((errors as { inner?: unknown[] }).inner) &&
    (errors as { inner: unknown[] }).inner.length > 0
  ) {
    const first = (errors as { inner: unknown[] }).inner[0] as {
      message?: unknown;
    };
    if (first && typeof first.message === "string") {
      return first.message;
    }
  }

  const obj = errors as Record<string, unknown>;
  if (typeof obj.message === "string") return obj.message;

  for (const key of Object.keys(obj)) {
    const msg = getFirstValidationMessage(obj[key]);
    if (msg) return msg;
  }
  return null;
}

export const SabAppsPlatformAdminView = ({
  abbreviation,
  platformSlug,
  pageTitle,
}: SabAppsPlatformAdminViewProps) => {
  const router = useRouter();
  const {
    business,
    aboutSection,
    updateAboutSection,
    onAboutVisibilityChange,
    handleSaveChanges,
    isLoading,
  } = useBusinessProfile(abbreviation, "about");
  const aboutPath = business
    ? getTabPath(business.id, business.abbreviation, "about")
    : getTabPath(0, abbreviation, "about");
  const configKey = CONFIG_KEY_MAP[platformSlug];
  const benefitsSectionTitle = BENEFITS_TITLE_MAP[platformSlug];

  const onTabChange = (tabId: BusinessProfileTabId) => {
    router.push(
      getTabPath(business?.id ?? 0, (business?.abbreviation as string) || abbreviation, tabId),
    );
  };

  if (!business) {
    return (
      <Box className="flex flex-col h-full" sx={{ width: "100%" }}>
        <Box sx={CONTENT_AREA_SX}>
          <Box sx={WHITE_CARD_SX} />
        </Box>
      </Box>
    );
  }

  const currentConfig = (aboutSection?.[configKey] ??
    null) as BolsappConfig | null;

  const handleSaveClick = () => {
    if (!currentConfig) {
      handleSaveChanges();
      return;
    }
    try {
      sabAppConfigSchema.validateSync(currentConfig, { abortEarly: false });
    } catch (err) {
      const msg = getFirstValidationMessage(err);
      toast.warning(
        msg ?? "Complete los campos obligatorios de la configuración de la app.",
      );
      return;
    }
    handleSaveChanges();
  };

  return (
    <Box className="flex flex-col h-full" sx={{ width: "100%" }}>
      <Box sx={{ width: "100%", margin: 0, padding: 0, marginTop: 0 }}>
        <BusinessProfileTabs
          activeTab="about"
          onTabChange={onTabChange}
          abbreviation={business.abbreviation}
        />
        <Box sx={{ px: "20px" }}>
          <PageHeader
            breadcrumbItems={[
              { label: "Inicio", href: "/intranet/" },
              {
                label: "Mantenimiento Web Coril",
                href: "/intranet/corporate-website",
              },
              {
                label: "Empresas",
                href: "/intranet/corporate-website/businesses",
              },
              { label: "Sobre la empresa", href: aboutPath },
              { label: pageTitle },
            ]}
            pageTitle={`← ${pageTitle}`}
            action={{
              label: "Guardar cambios",
              onClick: handleSaveClick,
              loading: isLoading,
              loadingLabel: "Guardando...",
            }}
          />
        </Box>
      </Box>
      <Box sx={CONTENT_AREA_SX}>
        <Box sx={WHITE_CARD_SX}>
          <SabAppsPlatformAdminContainer
            data={aboutSection}
            onChange={updateAboutSection}
            onVisibilityChange={onAboutVisibilityChange}
            configKey={configKey}
            benefitsSectionTitle={benefitsSectionTitle}
            abbreviation={abbreviation}
          />
        </Box>
      </Box>
    </Box>
  );
};
