"use client";

import { Box, Button, Typography } from "@mui/material";
import { PageHeader } from "modules/corporate-website/shared/PageHeader";
import { LIST_SECTION_STYLES } from "modules/corporate-website/constants";
import { UploadTrayIcon, PlusIcon } from "@global/icons";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

import { SabProductsTable } from "../../sab/SabProductsTable/SabProductsTable";
import { SafProductsFilters } from "../../saf/SafProductsFilters/SafProductsFilters";
import { EmptyProductsState } from "../EmptyProductsState/EmptyProductsState";
import { SafProductsTable } from "../../saf/SafProductsTable/SafProductsTable";

import type { SafProduct } from "modules/corporate-website/modules/products/interfaces/Products";
import type { CompanyProductsSectionProps } from "./interfaces/CompanyProductsSectionProps";

export const CompanyProductsSection = ({
  companySlug,
  companyLabel,
  products,
  onBulkUpload,
  onDocumentBulkUpload,
  onCreateProduct,
  onEditProduct,
  onDeleteProduct,
  onSearch,
  currentPage,
  totalPages,
  totalItems,
  onPageChange,
  filters,
  onFilterChange,
  isLoading,
}: CompanyProductsSectionProps) => {
  const isSaf = companySlug === "saf";
  const isEmpty = products.length === 0;

  return (
    <>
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
            {
              label: "Productos",
              href: "/intranet/corporate-website/products",
            },
            { label: companyLabel },
          ]}
          pageTitle={`Productos - ${companyLabel}`}
          actions={
            isSaf && !isEmpty
              ? [
                  {
                    label: "Carga masiva de Productos",
                    variant: "outlined",
                    onClick: onBulkUpload,
                    icon: <UploadTrayIcon sx={{ fontSize: 20 }} />,
                  },
                  {
                    label: "Crear producto",
                    onClick: onCreateProduct,
                    icon: <PlusIcon sx={{ fontSize: 20 }} />,
                  },
                ]
              : !isSaf
                ? [
                    {
                      label: "Carga masiva de Productos",
                      variant: "outlined",
                      onClick: onBulkUpload,
                      icon: <UploadTrayIcon sx={{ fontSize: 20 }} />,
                    },
                    {
                      label: "Crear producto",
                      onClick: onCreateProduct,
                      icon: <PlusIcon sx={{ fontSize: 20 }} />,
                    },
                  ]
                : undefined
          }
        />

        {isSaf && !isEmpty && (
          <SafProductsFilters
            onSearch={onSearch}
            onDocumentBulkUpload={onDocumentBulkUpload}
            filters={filters}
            onFilterChange={onFilterChange}
            companySlug={companySlug}
          />
        )}

        {!isSaf && !isEmpty && onDocumentBulkUpload && (
          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button
              variant="outlined"
              onClick={onDocumentBulkUpload}
              startIcon={<UploadTrayIcon sx={{ fontSize: 20 }} />}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                fontSize: "14px",
                borderRadius: "10px",
                borderColor: "#E2E8F0",
                color: "#1E293B",
                "&:hover": { borderColor: "#CBD5E1", backgroundColor: "#F8FAFC" },
              }}
            >
              Carga masiva de documentos
            </Button>
          </Box>
        )}
      </Box>

      <Box sx={{ marginTop: isEmpty ? 3 : 2 }}>
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <Typography sx={{ color: '#64748B' }}>Cargando productos...</Typography>
          </Box>
        ) : isEmpty ? (
          <EmptyProductsState
            onBulkUpload={onBulkUpload}
            onCreateProduct={onCreateProduct}
          />
        ) : isSaf ? (
          <SafProductsTable
            products={products as SafProduct[]}
            onEdit={onEditProduct as (p: SafProduct) => void}
            onDelete={onDeleteProduct as (p: SafProduct) => void}
          />
        ) : (
          <SabProductsTable products={products} onEdit={onEditProduct} onDelete={onDeleteProduct} />
        )}
      </Box>

      {!isEmpty && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 3,
            px: 2,
            color: "#64748B",
          }}
        >
          <Button
            startIcon={<ChevronLeftIcon className="w-4 h-4" />}
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            sx={{ textTransform: "none", color: "#1E293B", fontWeight: 600 }}
          >
            Atrás
          </Button>

          <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
            {Array.from({ length: totalPages }).map((_, i) => {
              const page = i + 1;
              const isSelected = page === currentPage;
              return (
                <Box
                  key={page}
                  onClick={() => onPageChange(page)}
                  sx={{
                    width: 32,
                    height: 32,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: isSelected ? 700 : 400,
                    color: isSelected ? "#1E293B" : "#64748B",
                    backgroundColor: isSelected ? "#F1F5F9" : "transparent",
                    "&:hover": { backgroundColor: "#F1F5F9" },
                  }}
                >
                  {page}
                </Box>
              );
            })}
          </Box>

          <Button
            endIcon={<ChevronRightIcon className="w-4 h-4" />}
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            sx={{ textTransform: "none", color: "#1E293B", fontWeight: 600 }}
          >
            Siguiente
          </Button>
        </Box>
      )}
    </>
  );
};
