"use client";

import { TransparencySection } from "../components/TransparencySection";
import { useTransparencySection } from "../hooks/useTransparencySection";
import { useFileUpload } from "modules/corporate-website/shared/hooks";
import type { TransparencySectionProps } from "../interfaces/TransparencySectionProps";

export const TransparencySectionContainer = ({
  data,
  onChange,
  companyId = 0,
  showPeriodicFiles = false,
}: TransparencySectionProps) => {
  const { onUpload: onPdfUpload, onDelete: onPdfDelete } = useFileUpload({
    prefix:
      companyId > 0
        ? `company-transparency-${companyId}-pdf`
        : "company-transparency-pdf",
    successMessage: "Archivo PDF subido correctamente al servidor",
    deleteSuccessMessage: "Archivo PDF eliminado correctamente del servidor",
  });

  const {
    data: sectionData,
    isCategoryExpanded,
    toggleCategory,
    updateCategory,
    updateItem,
    addItem,
    removeItem,
    moveItem,
    addCategoryModalOpen,
    handleOpenAddCategory,
    handleCloseAddCategory,
    handleConfirmAddCategory,
    removeCategory,
    isRemoveModalOpen,
    removingPending,
    removePendingKind,
    cancelRemovePending,
    confirmRemovePending,
    categoryPage,
    totalCategoryPages,
    setCategoryPage,
  } = useTransparencySection({
    data,
    onChange: (patch, meta) => onChange(patch, meta),
    companyId,
  });

  return (
    <TransparencySection
      data={sectionData}
      isCategoryExpanded={isCategoryExpanded}
      toggleCategory={toggleCategory}
      updateCategory={updateCategory}
      updateItem={updateItem}
      addItem={addItem}
      removeItem={removeItem}
      removeCategory={removeCategory}
      moveItem={moveItem}
      addCategoryModalOpen={addCategoryModalOpen}
      onOpenAddCategory={handleOpenAddCategory}
      onCloseAddCategory={handleCloseAddCategory}
      onConfirmAddCategory={handleConfirmAddCategory}
      onPdfUpload={onPdfUpload}
      onPdfDelete={onPdfDelete}
      isRemoveModalOpen={isRemoveModalOpen}
      removingPending={removingPending}
      removePendingKind={removePendingKind}
      onCancelRemovePending={cancelRemovePending}
      onConfirmRemovePending={confirmRemovePending}
      categoryPage={categoryPage}
      totalCategoryPages={totalCategoryPages}
      onCategoryPageChange={setCategoryPage}
      companyId={companyId}
      showPeriodicFiles={showPeriodicFiles}
    />
  );
};
