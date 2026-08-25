"use client";

import { Box, Typography, IconButton } from "@mui/material";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { PageHeader } from "modules/corporate-website/shared/PageHeader";
import { LIST_SECTION_STYLES } from "modules/corporate-website/constants";
import { LEADS_TABS } from "../../constants";
import type { LeadsTabId } from "../../interfaces/Leads";

interface LeadDetailSectionHeaderProps {
  tabId: LeadsTabId;
  onBack: () => void;
  pageTitle: string;
}

const SECTION_TITLE_COLOR = "#1B2559";

export const LeadDetailSectionHeader = ({
  tabId,
  onBack,
  pageTitle,
}: LeadDetailSectionHeaderProps) => {
  const currentTabConfig = LEADS_TABS.find((t) => t.id === tabId);
  const tabLabel = currentTabConfig?.tabLabel || "Detalle";

  return (
    <Box
      sx={{
        marginTop: 1,
        ...LIST_SECTION_STYLES.whiteCard,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <PageHeader
        contentOnly
        breadcrumbItems={[
          { label: "Inicio", href: "/intranet/" },
          {
            label: "Mantenimiento Web Coril",
            href: "/intranet/corporate-website",
          },
          {
            label: tabLabel,
            href: currentTabConfig?.path || "/intranet/corporate-website",
          },
          { label: "Detalle" },
        ]}
        pageTitle=""
      />

      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: -1 }}>
        <IconButton onClick={onBack} sx={{ p: 0, color: SECTION_TITLE_COLOR }}>
          <ArrowLeftIcon className="w-6 h-6" />
        </IconButton>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            color: SECTION_TITLE_COLOR,
            fontSize: "1.5rem",
          }}
        >
          {pageTitle}
        </Typography>
      </Box>
    </Box>
  );
};
