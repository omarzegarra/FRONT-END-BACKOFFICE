"use client";

import { useRouter } from "next/navigation";
import { Box } from "@mui/material";
import { toast } from "react-toastify";
import { PageHeader } from "modules/corporate-website/shared/PageHeader";
import { CORPORATE_WEBSITE_CONTAINER_STYLES } from "modules/corporate-website/constants";
import { useFileUpload } from "modules/corporate-website/shared/hooks";
import { useBusinessProfile } from "modules/corporate-website/modules/businesses/hooks/useBusinessProfile";
import { getTabPath } from "modules/corporate-website/modules/businesses/utils";
import { BusinessProfileTabs } from "modules/corporate-website/modules/businesses/components/shared";
import type { BusinessProfileTabId } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";
import { safFondosConfigSchema } from "modules/corporate-website/schemas/saf-fondos.schema";
import { FondosAdminForm } from "./components/FondosAdminForm";
import type { FondosPlatformAdminViewProps } from "./interfaces/FondosPlatformAdminProps";

function getFirstValidationMessage(errors: unknown): string | null {
  if (!errors || typeof errors !== "object") return null;
  if (
    "inner" in (errors as Record<string, unknown>) &&
    Array.isArray((errors as { inner?: unknown[] }).inner) &&
    (errors as { inner: unknown[] }).inner.length > 0
  ) {
    const first = (errors as { inner: unknown[] }).inner[0] as { message?: unknown };
    if (first && typeof first.message === "string") return first.message;
  }
  const obj = errors as Record<string, unknown>;
  if (typeof obj.message === "string") return obj.message;
  for (const key of Object.keys(obj)) {
    const msg = getFirstValidationMessage(obj[key]);
    if (msg) return msg;
  }
  return null;
}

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

export const FondosPlatformAdminView = ({
  abbreviation,
  platformSlug,
  pageTitle,
}: FondosPlatformAdminViewProps) => {
  const router = useRouter();
  const {
    business,
    aboutSection,
    updateAboutSection,
    saveAboutSection,
    handleSaveChanges,
    isLoading,
  } = useBusinessProfile(abbreviation, "about");
  const aboutPath = business
    ? getTabPath(business.id, business.abbreviation, "about")
    : getTabPath(0, abbreviation, "about");
  const configKey =
    platformSlug === "fondos-inversion"
      ? "fondosInversionConfig"
      : "fondosMutuosConfig";
  const config = aboutSection?.[configKey];

  const handleSaveClick = () => {
    if (!config) {
      handleSaveChanges();
      return;
    }
    try {
      safFondosConfigSchema.validateSync(config, { abortEarly: false });
    } catch (err) {
      const msg = getFirstValidationMessage(err);
      toast.warning(
        msg ?? "Complete los campos obligatorios de la plataforma (Portada y Beneficios).",
      );
      return;
    }
    handleSaveChanges();
  };

  const onTabChange = (tabId: BusinessProfileTabId) => {
    router.push(getTabPath(business?.id ?? 0, business?.abbreviation || abbreviation, tabId));
  };

  const onPatch = (patch: Record<string, unknown>) => {
    if (!config) return;
    const fullPatch = {
      [configKey]: { ...config, ...patch },
    } as Parameters<typeof updateAboutSection>[0];
    updateAboutSection(fullPatch);
  };

  const onVisibilityChange = (patch: Record<string, unknown>) => {
    if (!config) return;
    const mergedConfig = { ...config, ...patch };
    const fullPatch = {
      [configKey]: mergedConfig,
    } as Parameters<typeof updateAboutSection>[0];
    updateAboutSection(fullPatch);
    try {
      safFondosConfigSchema.validateSync(mergedConfig, { abortEarly: false });
    } catch (err) {
      const msg = getFirstValidationMessage(err);
      toast.warning(
        msg ?? "Complete los campos obligatorios antes de guardar.",
      );
      return;
    }
    saveAboutSection(fullPatch);
  };

  const prefix = `saf-fondos-admin-${abbreviation || "default"}-${platformSlug}`;
  const { onUpload, onDelete } = useFileUpload({
    prefix,
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  if (!business) {
    return (
      <Box className="flex flex-col h-full" sx={{ width: "100%" }}>
        <Box sx={CONTENT_AREA_SX}>
          <Box sx={WHITE_CARD_SX} />
        </Box>
      </Box>
    );
  }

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
          {config && (
            <FondosAdminForm
              config={config}
              onPatch={onPatch}
              onVisibilityChange={onVisibilityChange}
              onUpload={onUpload}
              onDelete={onDelete}
            />
          )}
        </Box>
      </Box>
    </Box>
  );
};
