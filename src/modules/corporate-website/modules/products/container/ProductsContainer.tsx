"use client";

import { useState, useCallback } from "react";
import { Box } from "@mui/material";
import { usePathname } from "next/navigation";
import {
  ProductsSectionHeader,
  ProductsCardsSection,
  CompanyProductsSection,
  ConfigurationSection,
  BulkUploadModalContainer,
  BulkUploadSuccessModal,
  CreateSectionModal,
} from "../components";
import { AddDocumentsDrawer } from "../components/shared/ConfigurationSection/components/AddDocumentsDrawer";
import { AddDocumentModal } from "../components/shared/ConfigurationSection/components/AddDocumentModal";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { PRODUCT_COMPANIES } from "../constants";
import { useProducts } from "../hooks/useProducts";
import { useProductsCompany } from "../hooks/useProductsCompany";
import { useProductsTable } from "../hooks/useProductsTable";
import { useProductConfig } from "../hooks/useProductConfig";
import type { DocumentItem } from "../adapters/product-config.adapter";

const TAB_CONFIGURACION = "configuracion";

import type { ConfigurationSectionData } from "../components/shared/ConfigurationSection/interfaces/ConfigurationSectionData";

interface ProductsContainerProps {
  productCompanySlug?: string;
}

export const ProductsContainer = ({
  productCompanySlug,
}: ProductsContainerProps) => {
  const pathname = usePathname();
  const isConfigRoute = pathname.includes("/configuracion");

  const productsLogic = useProducts(productCompanySlug);
  const companyLogic = useProductsCompany(productCompanySlug);
  const tableLogic = useProductsTable(companyLogic.products);

  const [bulkUploadOpen, setBulkUploadOpen] = useState(false);
  const [documentBulkUploadOpen, setDocumentBulkUploadOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [uploadedCount, setUploadedCount] = useState(0);
  const [successVariant, setSuccessVariant] = useState<
    "products" | "documents"
  >("products");
  const [createSectionModalOpen, setCreateSectionModalOpen] = useState(false);
  const [createSectionModalTitle, setCreateSectionModalTitle] =
    useState("Crear sección");

  const {
    sections: configurationSections,
    documentsMap: sectionDocuments,
    loading: isConfigLoading,
    refreshConfig,
    createSection,
    addDocumentToSection,
    toggleSectionStatus,
    toggleDocumentStatus,
    isDeleteSectionModalOpen,
    deletingSection,
    requestDeleteSection,
    cancelDeleteSection,
    confirmDeleteSection,
    isDeleteDocumentModalOpen,
    deletingDocument,
    requestDeleteDocument,
    cancelDeleteDocument,
    confirmDeleteDocument,
  } = useProductConfig(productCompanySlug);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedSection, setSelectedSection] =
    useState<ConfigurationSectionData | null>(null);
  const [addDocumentModalOpen, setAddDocumentModalOpen] = useState(false);
  const [editingDocument, setEditingDocument] = useState<DocumentItem | null>(
    null,
  );

  const handleBulkUploadClick = useCallback(() => setBulkUploadOpen(true), []);
  const handleBulkUploadClose = useCallback(() => setBulkUploadOpen(false), []);

  const handleOpenCreateSectionModal = useCallback(
    (title: string = "Crear sección") => {
      setCreateSectionModalTitle(title);
      setCreateSectionModalOpen(true);
    },
    [],
  );

  const handleOpenDrawer = useCallback((section: ConfigurationSectionData) => {
    setSelectedSection(section);
    setDrawerOpen(true);
  }, []);

  const handleOpenEditDocument = useCallback((doc: DocumentItem) => {
    setEditingDocument(doc);
    setAddDocumentModalOpen(true);
  }, []);

  const handleAddDocument = useCallback(
    async (data: { name: string; code: string }) => {
      if (!selectedSection) return;
      const success = await addDocumentToSection(
        selectedSection.id,
        data,
        editingDocument?.id,
      );
      if (success) {
        setAddDocumentModalOpen(false);
        setEditingDocument(null);
      }
    },
    [selectedSection, addDocumentToSection, editingDocument],
  );

  const handleCreateSection = useCallback(
    async (data: { code: string; name: string; description?: string; fondoId?: string }) => {
      const success = await createSection(data);
      if (success) {
        setCreateSectionModalOpen(false);
      }
    },
    [createSection],
  );

  const handleDocumentBulkUploadClick = useCallback(
    () => setDocumentBulkUploadOpen(true),
    [],
  );
  const handleDocumentBulkUploadClose = useCallback(
    () => setDocumentBulkUploadOpen(false),
    [],
  );

  const handleBulkUploadSuccess = useCallback(
    (
      count: number,
      hasErrors: boolean = false,
      variant: "products" | "documents" = "products",
    ) => {
      setUploadedCount(count);
      setSuccessVariant(variant);

      if (!hasErrors) {
        setSuccessModalOpen(true);
      }

      if (variant === "products") {
        companyLogic.refreshProducts();
      }
    },
    [companyLogic],
  );
  const handleSuccessModalClose = useCallback(
    () => setSuccessModalOpen(false),
    [],
  );
  if (companyLogic.isValidCompanySlug && productCompanySlug && !isConfigRoute) {
    const isSaf = productCompanySlug === "saf";
    const isDocumentCompany = isSaf || productCompanySlug === "sab" || productCompanySlug === "st" || productCompanySlug === "corfid";
    const hasActiveConfigs = configurationSections.some(
      (s) => s.status && (sectionDocuments[s.id] ?? []).some((d) => d.status === "active"),
    );
    const hasProducts = (tableLogic.totalItems ?? 0) > 0;
    const showDocumentBulkUpload = isDocumentCompany && hasActiveConfigs && hasProducts;

    return (
      <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100%" }}>
        <CompanyProductsSection
          companySlug={productCompanySlug}
          companyLabel={companyLogic.companyLabel}
          products={tableLogic.paginatedProducts}
          onBulkUpload={handleBulkUploadClick}
          onDocumentBulkUpload={
            showDocumentBulkUpload ? handleDocumentBulkUploadClick : undefined
          }
          onCreateProduct={companyLogic.handleCreateProduct}
          onEditProduct={companyLogic.handleEditProduct}
          onDeleteProduct={companyLogic.handleDeleteProduct}
          onSearch={tableLogic.handleApplyFilters}
          currentPage={tableLogic.currentPage}
          totalPages={tableLogic.totalPages}
          totalItems={tableLogic.totalItems}
          onPageChange={tableLogic.handlePageChange}
          filters={tableLogic.filters}
          onFilterChange={tableLogic.handleFilterChange}
          isLoading={companyLogic.isLoading}
        />
        <BulkUploadModalContainer
          open={bulkUploadOpen}
          onClose={handleBulkUploadClose}
          onSuccess={(count, hasErrors) =>
            handleBulkUploadSuccess(count, hasErrors, "products")
          }
          title="Carga masiva de Productos"
          variant="products"
          companySlug={productCompanySlug}
        />
        <BulkUploadModalContainer
          open={documentBulkUploadOpen}
          onClose={handleDocumentBulkUploadClose}
          onSuccess={(count, hasErrors) =>
            handleBulkUploadSuccess(count, hasErrors, "documents")
          }
          title="Carga masiva de documentos"
          description="Sube un solo archivo ZIP que contenga el Excel de mapeo y los PDF correspondientes a los productos."
          variant="documents"
          companySlug={productCompanySlug}
        />
        <BulkUploadSuccessModal
          open={successModalOpen}
          onClose={handleSuccessModalClose}
          count={uploadedCount}
          onDocumentBulkUpload={
            showDocumentBulkUpload ? handleDocumentBulkUploadClick : undefined
          }
          variant={successVariant}
        />
      </Box>
    );
  }

  if (companyLogic.isValidCompanySlug && productCompanySlug && isConfigRoute) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100%" }}>
        <ConfigurationSection
          companySlug={productCompanySlug}
          companyLabel={companyLogic.companyLabel}
          onCreateSection={() => handleOpenCreateSectionModal("Crear sección")}
          sections={configurationSections}
          onActionSection={handleOpenDrawer}
          onToggleStatus={(section) => toggleSectionStatus(section.id)}
          onDeleteSection={(section) => requestDeleteSection(section.id)}
          isLoading={isConfigLoading}
        />
        <CustomModalConfirmation
          open={isDeleteSectionModalOpen}
          onClose={cancelDeleteSection}
          onConfirm={confirmDeleteSection}
          title="¿Eliminar sección?"
          content="Se eliminará la sección junto con sus documentos configurados. Dejará de mostrarse en el sitio público."
          question="¿Deseas continuar con la eliminación?"
          labelPrimary={deletingSection ? "Eliminando..." : "Eliminar"}
          labelSecundary="Cancelar"
        />
        <CreateSectionModal
          open={createSectionModalOpen}
          onClose={() => setCreateSectionModalOpen(false)}
          onSubmit={handleCreateSection}
          title={createSectionModalTitle}
          loading={isConfigLoading}
          companySlug={productCompanySlug}
        />
        <AddDocumentsDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          sectionTitle={selectedSection?.section}
          onAddDocument={() => {
            setEditingDocument(null);
            setAddDocumentModalOpen(true);
          }}
          onEditDocument={handleOpenEditDocument}
          onDeleteDocument={(doc) => requestDeleteDocument(doc.id)}
          documents={
            selectedSection ? (sectionDocuments[selectedSection.id] ?? []) : []
          }
          onToggleDocumentStatus={(doc) => toggleDocumentStatus(doc.id)}
        />
        <CustomModalConfirmation
          open={isDeleteDocumentModalOpen}
          onClose={cancelDeleteDocument}
          onConfirm={confirmDeleteDocument}
          title="¿Eliminar documento?"
          content="El documento dejará de mostrarse en el sitio público."
          question="¿Deseas continuar con la eliminación?"
          labelPrimary={deletingDocument ? "Eliminando..." : "Eliminar"}
          labelSecundary="Cancelar"
        />
        <AddDocumentModal
          open={addDocumentModalOpen}
          onClose={() => {
            setEditingDocument(null);
            setAddDocumentModalOpen(false);
          }}
          onSubmit={handleAddDocument}
          editData={
            editingDocument
              ? { name: editingDocument.name, code: editingDocument.code }
              : undefined
          }
          loading={isConfigLoading}
        />
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100%" }}>
      <ProductsSectionHeader
        tabConfigs={productsLogic.tabConfigs}
        activeTabId={productsLogic.activeTabId}
        onTabChange={productsLogic.handleTabChange}
      />
      <ProductsCardsSection
        companies={PRODUCT_COMPANIES}
        selectedCompanyId={productsLogic.selectedCompanyId}
        onSelectCompany={(id) =>
          companyLogic.handleSelectCompany(
            id,
            productsLogic.activeTabId === TAB_CONFIGURACION,
          )
        }
      />
    </Box>
  );
};
