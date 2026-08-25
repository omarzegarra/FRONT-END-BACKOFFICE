"use client";

import { Box } from "@mui/material";
import { useEffect } from "react";
import { LeadsFilter } from "../components/LeadsFilter";
import { LeadsDataTable } from "../components/LeadsTable";
import { LeadsPagination } from "../components/LeadsPagination";
import { SectionTabs } from "modules/corporate-website/shared/SectionTabs";
import { PageHeader } from "modules/corporate-website/shared/PageHeader";
import type { UseLeadsReturn } from "../hooks/useLeads";
import { useRouter } from "next/navigation";
import { LIST_SECTION_STYLES } from "modules/corporate-website/constants";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";

interface LeadsContainerProps {
  leadsLogic: UseLeadsReturn;
}

export const LeadsContainer = ({ leadsLogic }: LeadsContainerProps) => {
  const router = useRouter();
  const { tabConfigs, activeTab } = leadsLogic;

  const currentTabConfig =
    tabConfigs.find((t) => t.id === activeTab) ?? tabConfigs[0];

  useEffect(() => {
    if (tabConfigs.length === 0) return;
    const isAllowed = tabConfigs.some((t) => t.id === activeTab);
    if (!isAllowed) {
      router.replace(tabConfigs[0].path);
    }
  }, [activeTab, tabConfigs, router]);

  const handleTabChange = (id: string) => {
    const tab = tabConfigs.find((t) => t.id === id);
    if (tab) {
      router.push(tab.path);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box sx={{ width: "100%", mb: 0 }}>
        <SectionTabs
          tabs={tabConfigs.map((t) => ({ id: t.id, label: t.tabLabel }))}
          activeTabId={leadsLogic.activeTab}
          onTabChange={handleTabChange}
          noHorizontalPadding
        />
      </Box>

      <Box
        sx={{
          marginTop: 1,
          ...LIST_SECTION_STYLES.whiteCard,
          display: "flex",
          flexDirection: "column",
          gap: 3,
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
            { label: currentTabConfig.tabLabel },
          ]}
          pageTitle={currentTabConfig.pageTitle}
        />
        <LeadsFilter
          currentTabId={leadsLogic.activeTab}
          filters={leadsLogic.filters}
          onFilterChange={leadsLogic.handleFilterChange}
          onSearch={leadsLogic.handleSearch}
          onExport={leadsLogic.handleExport}
        />
      </Box>

      <Box sx={{ marginTop: 2 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <LeadsDataTable
            leadsList={leadsLogic.leadsList}
            currentTabId={leadsLogic.activeTab}
            onViewDetail={leadsLogic.handleViewDetail}
            onDelete={leadsLogic.handleDelete}
            selectedIds={leadsLogic.selectedIds}
            onSelectAll={leadsLogic.handleSelectAll}
            onSelectOne={leadsLogic.handleSelectOne}
          />
          <CustomModalConfirmation
            open={leadsLogic.confirmDeleteOpen}
            onClose={leadsLogic.handleCloseConfirmDelete}
            onConfirm={leadsLogic.handleConfirmDelete}
            title="¿Eliminar registro?"
            content="Estás a punto de eliminar este registro. Esta acción no se puede deshacer."
            question="¿Deseas continuar con la eliminación?"
            labelPrimary="Eliminar"
            labelSecundary="Cancelar"
          />
          <LeadsPagination
            pageSize={leadsLogic.pageSize}
            totalEntries={leadsLogic.totalEntries}
            currentPage={leadsLogic.page}
            onPageChange={leadsLogic.handlePageChange}
            onPageSizeChange={leadsLogic.handlePageSizeChange}
          />
        </Box>
      </Box>
    </Box>
  );
};
