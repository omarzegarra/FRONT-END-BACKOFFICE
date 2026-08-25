"use client";

import { Box } from "@mui/material";
import { NewsFilter } from "../components/NewsFilter";
import { NewsDataTable } from "../components/NewsTable";
import { NewsPagination } from "../components/NewsPagination";
import type { News, NewsFilters } from "../interfaces/News";
import { LIST_SECTION_STYLES } from "modules/corporate-website/constants";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { PageHeader } from "modules/corporate-website/shared/PageHeader";

export interface NewsContainerProps {
  newsList: News[];
  totalEntries: number;
  page: number;
  pageSize: number;
  handlePageChange: (page: number) => void;
  handlePageSizeChange: (pageSize: number) => void;
  filters: NewsFilters;
  handleFilterChange: (filters: NewsFilters) => void;
  handleClearFilters: () => void;
  handleSearch: () => void;
  handleTogglePublished: (id: string, published: boolean) => void;
  handleEdit: (news: News) => void;
  handleDelete: (id: string) => void;
  handleAddNew: () => void;
  confirmDeleteOpen?: boolean;
  handleConfirmDelete?: () => void;
  handleCloseConfirmDelete?: () => void;
  onlyTableAndPagination?: boolean;
}

export const NewsContainer = ({
  newsList,
  totalEntries,
  page,
  pageSize,
  handlePageChange,
  handlePageSizeChange,
  filters,
  handleFilterChange,
  handleClearFilters,
  handleSearch,
  handleTogglePublished,
  handleEdit,
  handleDelete,
  handleAddNew,
  confirmDeleteOpen,
  handleConfirmDelete,
  handleCloseConfirmDelete,
  onlyTableAndPagination = false,
}: NewsContainerProps) => {
  const content = onlyTableAndPagination ? (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <NewsDataTable
        newsList={newsList}
        onTogglePublished={handleTogglePublished}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <NewsPagination
        pageSize={pageSize}
        totalEntries={totalEntries}
        currentPage={page}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />
    </Box>
  ) : (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Box sx={LIST_SECTION_STYLES.whiteCard}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <PageHeader
            contentOnly
            breadcrumbItems={[
              { label: "Inicio", href: "/intranet/" },
              {
                label: "Mantenimiento Web Coril",
                href: "/intranet/corporate-website",
              },
              { label: "Noticias" },
            ]}
            pageTitle="Noticias"
            action={{
              label: "+ Nueva noticia",
              onClick: handleAddNew || (() => {}),
              loading: false,
              buttonWidth: 200,
            }}
          />
          <NewsFilter
            filters={filters}
            onFilterChange={handleFilterChange}
            onClear={handleClearFilters}
            onSearch={handleSearch}
          />
        </Box>
      </Box>

      <Box sx={{ marginTop: 2 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <NewsDataTable
            newsList={newsList}
            onTogglePublished={handleTogglePublished}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
          <NewsPagination
            pageSize={pageSize}
            totalEntries={totalEntries}
            currentPage={page}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box>
      {content}
      <CustomModalConfirmation
        open={confirmDeleteOpen || false}
        onClose={handleCloseConfirmDelete || (() => {})}
        onConfirm={handleConfirmDelete || (() => {})}
        title="¿Eliminar noticia?"
        content="Estás a punto de eliminar esta noticia. Esta acción no se puede deshacer."
        question="¿Deseas continuar con la eliminación?"
        labelPrimary="Eliminar"
        labelSecundary="Cancelar"
      />
    </Box>
  );
};
