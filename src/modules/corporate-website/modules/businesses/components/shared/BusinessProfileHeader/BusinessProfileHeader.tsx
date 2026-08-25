"use client";

import { Box } from "@mui/material";
import { BusinessProfileTabs } from "../BusinessProfileTabs";
import { PageHeader } from "modules/corporate-website/shared/PageHeader";
import type { BusinessProfileHeaderProps } from "./interfaces/BusinessProfileHeaderProps";

export const BusinessProfileHeader = ({
  activeTab,
  onTabChange,
  abbreviation,
  pageTitle,
  onSave,
  isLoading = false,
}: BusinessProfileHeaderProps) => (
  <Box sx={{ width: "100%", margin: 0, padding: 0, marginTop: 0 }}>
    <BusinessProfileTabs
      activeTab={activeTab}
      onTabChange={onTabChange}
      abbreviation={abbreviation}
    />
    <Box
      sx={{
        paddingLeft: "20px",
        paddingRight: "20px",
        boxSizing: "border-box",
      }}
    >
      <PageHeader
        breadcrumbItems={[
          { label: "Inicio", href: "/intranet/" },
          {
            label: "Mantenimiento Web Coril",
            href: "/intranet/corporate-website",
          },
          { label: "Empresas", href: "/intranet/corporate-website/businesses" },
          { label: pageTitle },
        ]}
        pageTitle={pageTitle}
        action={
          onSave != null
            ? {
                label:
                  activeTab === "announcement"
                    ? "Actualizar"
                    : "Guardar cambios",
                onClick: onSave,
                loading: isLoading,
                loadingLabel:
                  activeTab === "announcement"
                    ? "Actualizando..."
                    : "Guardando...",
              }
            : undefined
        }
        compact
      />
    </Box>
  </Box>
);
