"use client";

import { Box } from "@mui/material";
import { ConfigurationSectionHeader } from "../components/ConfigurationSectionHeader";
import { GeneralTabForm } from "../components/GeneralTabForm";
import { FormTabForm } from "../components/FormTabForm";
import { CORPORATE_WEBSITE_CONTAINER_STYLES } from "modules/corporate-website/constants";
import type { ConfigurationSectionFormValues } from "../interfaces/ConfigurationForm";
import type { ConfigurationTabId } from "../constants";
import type { UseFormReturn } from "react-hook-form";

interface ConfigurationContainerProps {
  methods: UseFormReturn<ConfigurationSectionFormValues>;
  onSubmit: () => void;
  isLoading: boolean;
  activeTab: ConfigurationTabId;
  onTabChange: (id: string) => void;
  tabConfigs: {
    id: ConfigurationTabId;
    tabLabel: string;
    pageTitle: string;
    path: string;
  }[];
  pageTitleForCurrentTab: string;
  currentTabLabel: string;
  onQuickSave?: () => void;
}

export function ConfigurationContainer({
  methods,
  onSubmit,
  isLoading,
  activeTab,
  onTabChange,
  tabConfigs,
  pageTitleForCurrentTab,
  currentTabLabel,
  onQuickSave,
}: ConfigurationContainerProps) {
  const tabsForHeader = tabConfigs.map((t) => ({
    id: t.id,
    label: t.tabLabel,
  }));

  const renderTabContent = () => {
    switch (activeTab) {
      case "general":
        return <GeneralTabForm methods={methods} onQuickSave={onQuickSave} />;
      case "form":
        return <FormTabForm methods={methods} onQuickSave={onQuickSave} />;
      default:
        return <GeneralTabForm methods={methods} onQuickSave={onQuickSave} />;
    }
  };

  return (
    <Box className="flex flex-col h-full">
      <ConfigurationSectionHeader
        activeTab={activeTab}
        onTabChange={onTabChange}
        tabs={tabsForHeader}
        pageTitle={pageTitleForCurrentTab}
        breadcrumbLastLabel={currentTabLabel}
        onSave={onSubmit}
        saveLabel="Guardar cambios"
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
        <div className="bg-white rounded-xl p-6">{renderTabContent()}</div>
      </Box>
    </Box>
  );
}
