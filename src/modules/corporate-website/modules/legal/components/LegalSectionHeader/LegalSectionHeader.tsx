"use client";

import { Box } from "@mui/material";
import { SectionTabs } from "modules/corporate-website/shared/SectionTabs";
import { PageHeader } from "modules/corporate-website/shared/PageHeader";
import type { LegalSectionHeaderProps } from "./interfaces/LegalSectionHeaderProps";

export const LegalSectionHeader = ({
  activeTab,
  onTabChange,
  tabs,
  pageTitle,
  breadcrumbLastLabel,
  onSave,
  isLoading = false,
}: LegalSectionHeaderProps) => (
  <Box sx={{ width: "100%", margin: 0, padding: 0, marginTop: 0 }}>
    <SectionTabs
      tabs={tabs}
      activeTabId={activeTab}
      onTabChange={onTabChange}
      noHorizontalPadding
    />
    <Box sx={{ marginTop: 3 }}>
      <PageHeader
        breadcrumbItems={[
          { label: "Inicio", href: "/intranet/" },
          {
            label: "Mantenimiento Web Coril",
            href: "/intranet/corporate-website",
          },
          { label: breadcrumbLastLabel },
        ]}
        pageTitle={pageTitle}
        action={{
          label: "Guardar cambios",
          onClick: onSave,
          loading: isLoading,
          loadingLabel: "Guardando...",
        }}
        compact
      />
    </Box>
  </Box>
);
