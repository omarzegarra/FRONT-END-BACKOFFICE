"use client";

import { Box } from "@mui/material";
import { LegalSectionHeader } from "../components/LegalSectionHeader";
import { LegalForm } from "../components/LegalForm";
import { ComplaintsBookForm } from "../components/ComplaintsBookForm";
import { CORPORATE_WEBSITE_CONTAINER_STYLES } from "modules/corporate-website/constants";
import type { LegalSectionFormValues } from "../interfaces/LegalForm";
import type { LegalTabId } from "../constants";
import type { UseFormReturn } from "react-hook-form";

interface LegalContainerProps {
  methods: UseFormReturn<LegalSectionFormValues>;
  onSubmit: () => void;
  isLoading: boolean;
  activeTab: LegalTabId;
  onTabChange: (id: string) => void;
  tabConfigs: { id: LegalTabId; tabLabel: string; pageTitle: string; path: string }[];
  pageTitleForCurrentTab: string;
  currentTabLabel: string;
}

export function LegalContainer({
  methods,
  onSubmit,
  isLoading,
  activeTab,
  onTabChange,
  tabConfigs,
  pageTitleForCurrentTab,
  currentTabLabel,
}: LegalContainerProps) {
  const tabsForHeader = tabConfigs.map((t) => ({ id: t.id, label: t.tabLabel }));

  return (
    <Box className="flex flex-col h-full">
      <LegalSectionHeader
        activeTab={activeTab}
        onTabChange={onTabChange}
        tabs={tabsForHeader}
        pageTitle={pageTitleForCurrentTab}
        breadcrumbLastLabel={currentTabLabel}
        onSave={onSubmit}
        isLoading={isLoading}
      />
      <Box
        className="pb-6 flex-1 overflow-auto"
        sx={{
          ...CORPORATE_WEBSITE_CONTAINER_STYLES.contentArea,
          paddingLeft: 0,
          paddingRight: 0,
        }}
      >
        <div className="bg-white rounded-xl p-6">
          {activeTab === "complaints-book" ? (
            <ComplaintsBookForm methods={methods} />
          ) : (
            <LegalForm methods={methods} activeTab={activeTab} />
          )}
        </div>
      </Box>
    </Box>
  );
}
